import { generateGetCustomerDetailsRequest, toGenerateOtpRequest, toGenerateValidateOtpRequest, getLeadRequestFromPolicyData, toDownloadPdf } from './biz';
import { openOtpPopup, openThankyouPopup } from './download-surrender-form';
import { toUpdateOtpPopup } from './render'

var otp_access_token;
var customerPolicyData;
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
            "requestJson": {"data":dataAes.encrypt(JSON.stringify(requestData)) },
            "headerJson": {
                "Authorization": "Bearer " + access_token
                //"encryptedIsFalse": "true"
            }
        }

        let apiUrl = apiConfig.getCustomerDetails;
        let apiError = document.querySelector('.surrender-form .surrender-form-api-error');

        callPostAPI(apiUrl, requestJson)
            .then(function (resp) {
                if (document.querySelector('.iflloader-section') !== null) {
                    document.querySelector('.iflloader-section').style.display = "none";
                }

                if (resp.statusCode == 200) {
                    var resp =JSON.parse(dataAes.decrypt(resp.responseJson.data));
                    if (resp.success == 'true') {
                        if (!resp.getPolicySummaryResponse) {
                            apiError.textContent = resp.message;
                            apiError.style.display = 'block';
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
        if(  document.querySelector('.iflloader-section')!="")
        {
            document.querySelector('.iflloader-section').style.display="none";

        }
        if (resp.statusCode == 200 && resp.responseJson.IsSuccess == true) {
            toDownloadPdf();
            openThankyouPopup();
            /* Close Book time Popup */
            /* if(bookCallData){
                closeBookTimePopup();
            } */
            /* clear inputs Book a time Popup */
            /* clearBookTimePopupValues();  */
            if(apiError.style.display == 'block'){
                apiError.style.display = 'none';
            }
        }else{
            if(resp.responseJson.error){
                apiError.textContent = resp.responseJson.error;
                apiError.style.display = 'block';
            }else{
                apiError.style.display = 'block';
            }
        }
    }).catch(function (err) {
        console.error(err);
    });
}
