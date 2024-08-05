import { generateApplicationRequest, generateEmailMobileRequest } from "./biz";

/* Token unclaim Amount API Call Start */
export function callTokenizationGetEmailMobileApi() {
    return new Promise(function (resolve, reject) {
        // let apiUrl = apiConfig.tokenizationGetCustomerDetails;

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

        }

        let apiUrl = "https://apig.indiafirstlife.com/getcustomerdetails/oauth/token/";
        var data = "grant_type=client_credentials";

        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                resolve(access_token);
            }
        });

        xhr.open("POST", apiUrl);
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.setRequestHeader("Authorization", "Basic YzcwMWJmODExYWEyNDY5YjgzMTdlM2I0MDJkOWQ4MGQ6TldRMU5qUTNaamd0TTJJMU9TMDBOems0TFRnek9ETXRaamt3WWpGallXRmxabVE0");

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in callTokenizationGetCustomerDetails:', error);
        reject(error);
    });
}

export function callTokenizationApplicationApi() {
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

        let apiUrl = 'https://apig.indiafirstlife.com/getpolicydetail/';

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

        let apiUrl = 'https://apig.indiafirstlife.com/getcustomerdetails/';

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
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

        let apiUrl = "https://uatgcpapi.indiafirstlife.com/getsimplifycfr/oauth/token/";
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
        xhr.setRequestHeader("Authorization", "Basic ZDJjODBiYTU4NWE0NGZmZmI3MjA4MTNjZTVhNDE1Njg6Tm1RM1ptVTBaRGN0TVdWbU15MDBORFF4TFRrMU16WXRZalV5TURFMVltWmlNRGN3");

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in simplifyToken:', error);
        reject(error);
    });
}

export function simplifyCFR(access_token, applicationNumber) {
    return new Promise(function (resolve, reject) {
        var requestData = {  
            "policyNumber": "",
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

        let apiUrl = 'https://uatgcpapi.indiafirstlife.com/getsimplifycfr/';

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
        // let apiUrl = apiConfig.tokenizationGetCustomerDetails;

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

        }

        let apiUrl = "https://uatgcpapi.indiafirstlife.com/website_data/oauth/token";
        var data = "grant_type=client_credentials";
        var data = "grant_type=YWIyOWE3YjMtZGFjYS00MmM3LWIyM2MtYjA5NmVmZmZhZjhl";
        var data = "client_id=ff82fdc39d4a4a36a31683ab5f60aedf";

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

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in cfrCodeToken:', error);
        reject(error);
    });
}

export function cfrCodeDetails(access_token, cfrCode) {
    return new Promise(function (resolve, reject) {
        var requestData = {
            "cfrCode": cfrCode
        };

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

        }

        var requestJson = {
            "requestJson": {
                "data": aes.encrypt(secretKey,JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": "Bearer " + access_token,
            }
        }

        let apiUrl = 'https://uatgcpapi.indiafirstlife.com/getsimplifycfr/';

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }

                var response = aes.decrypt(secretKey,resp.responseJson.data);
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