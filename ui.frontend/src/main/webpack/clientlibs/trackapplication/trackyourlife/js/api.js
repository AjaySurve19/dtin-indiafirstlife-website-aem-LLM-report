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

export function uploadomnidocstoken(element) {
    // WARNING: For POST requests, body is set to null by browsers.
    var data = new FormData();
    data.append("siteidentifier", "api_omni_tokenization");
    //var data = "grant_type=client_credentials&client_id=6b38e6bd72b940459b92af04d4efcfa9&client_secret=MGY4ZDUzYTYtOWUyZS00NDVlLWFkN2MtNTA4NWNmYWIwZDE0";
    var xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var access_token = JSON.parse(this.responseText).access_token;
            uploadomnidocs(access_token, element);
        }
    });

    xhr.open("POST", apiConfig.tokenbasedapi);
    //xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    //xhr.setRequestHeader("Authorization", "Basic NmIzOGU2YmQ3MmI5NDA0NTliOTJhZjA0ZDRlZmNmYTk6TUdZNFpEVXpZVFl0T1dVeVpTMDBORFZsTFdGa04yTXROVEE0TldObVlXSXdaREUw");
    xhr.send(data);
}

function uploadomnidocs(access_token, element) {

    var inputfieldsubmitted = false;
    var responseObj = "";   
    var body = document.querySelector('body');
    var inputElements = element.currentTarget.parentElement.parentElement.querySelectorAll('.input_wrapper input');
    inputElements.forEach(function (inputElement) {
        if (inputElement.previousElementSibling.previousElementSibling.classList.contains('active-state')) {
            let file = inputElement.files[0];

            if (file) {
                let reader = new FileReader();

                reader.onload = function () {
                    let base64file = reader.result.split(',')[1]; // Extract base64 data
                    // console.log('base64file', base64file);

                    let applicationNumber = inputElement.getAttribute("data-policyno")
                    let docList = convertCamelToSnake(inputElement.getAttribute("data-filetype").replaceAll(' ','_'))
                    let omniJson = {
                        // esbOmniReq: {
                        //     "templateName": "New Business Non AAG",
                        //     "fieldName": "Application_number,FPC_Code",
                        //     "fieldValue": policyNumber+",STH01",
                        //     "documentList": `D:/OmniDocs/generic_omni/${file.name}`,
                        //     "docList": inputElement.getAttribute("data-filetype").replaceAll(' ','_')|| "Others"
                        // },
                        esbOmniReq :{
                            "templateName": "New Business Non AAG",
                            "fieldName": "Application_number,FPC_Code ",
                            "fieldValue": applicationNumber+",STH01 ",
                            "documentList": `D:/OmniDocs/generic_omni/${file.name}`,
                            "docList": docList + " "|| "Others"
                        },
                        doc: base64file,
                    };

                    let encryptReqjson = aes.encrypt(secretKey, JSON.stringify(omniJson));
                    // console.log(encryptReqjson);

                    let requestJson = {
                        "requestJson": { "data": encryptReqjson },
                        "headerJson": {
                            "Authorization": "Bearer " + access_token
                        }
                    };

                let apiUrl = apiConfig.omiuploadDoc;
                    callPostAPI(apiUrl, requestJson).then(function (resp) {
                        inputfieldsubmitted = true;
                        console.log(resp);
                        if (resp.responseJson.header.statusCode == "200" && resp.responseJson.header.responseMessage.toLowerCase() == "success") {
                            $('.uploaddocuments .upload-section').removeClass("center-upload");
                            body.style.overflow = '';
                            $('.upload-btn:visible').addClass('uploaded');
                            $('.upload-btn:visible').text('uploaded');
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
    });
}


function convertCamelToSnake(str) {
    return str.replace(/([a-z])([A-Z])/g, '$1_$2');
}