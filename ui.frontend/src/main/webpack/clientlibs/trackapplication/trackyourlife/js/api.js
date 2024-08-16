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

        let apiUrl = "https://apig.indiafirstlife.com/getsimplifycfr/oauth/token/";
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

        let apiUrl = 'https://apig.indiafirstlife.com/getsimplifycfr/';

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

export function cfrCodeDetails(access_token, cfrCode) {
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

        let apiUrl = 'https://uatgcpapi.indiafirstlife.com/website_data/cfrMasterDetails';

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