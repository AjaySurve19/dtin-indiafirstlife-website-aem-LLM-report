import { replaceDomain } from '../../../common/common-style/js/replace-domain.js';
import { renderClaimDetails } from './render.js';
import {getHyperPersonalizationData} from './track-claim.js';

// document.addEventListener('DOMContentLoaded', function () {
//     if (sessionStorage.hasOwnProperty("trackclaim")) {
//         trackdarapitoken();
//     }
// })

export function trackdarapitoken() {

    var data = new FormData();
    data.append("siteidentifier", "api_gettrackclaimdata_tokengenerate");

    var xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            trackclaim(this.responseText)
        }
    });

    xhr.open("POST", apiConfig.tokenbasedapi);
    // xhr.setRequestHeader("Authorization", "Basic MGM2ZGZlN2UwNjBiNDcxNWFkYzQxZjYyNGJiOWNjODE6WmpabU5UTTJaVFF0TXpNMU55MDBZelEzTFRnelpqUXRPR1l5TnprelltTmhZbVJt");
    //xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    //xhr.setRequestHeader("Cookie", "incap_ses_49_2901796=/U3USieEIQVkKozNdxWuAP92dGUAAAAA1OjtHckQMwYqvaMCY4uiLg==; incap_ses_50_2901796=j21GZhtX50KnX9dSAqOxALLidmUAAAAA3hY8Q9iKX+g+4KqXXVxqDg==; visid_incap_2901796=2NKMY3ylQCKfepzvS5XXJEFpbWUAAAAAQUIPAAAAAACGxx/FQthPrq7vBAIGnss0");

    xhr.send(data);
}

function trackclaim(response) {

    var response = JSON.parse(response);
    var access_token = response.access_token;
    let data = { "data": dataAes.encrypt(sessionStorage.getItem("trackclaim")) }
    // let data = JSON.stringify({
    //     "claimType": "PMJJBY",
    //     "masterPolicyNumber": "",
    //     "registerDataType": "account number",
    //     "registerDataValue": "34438100000685",
    //     "dob": ""
    // });

    var xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            console.log(this.responseText);
            var resp = JSON.parse(this.responseText)
            resp = JSON.parse(dataAes.decrypt(resp.data))
            if (resp.hasOwnProperty("getTrackClaimData")) {
                if (resp.getTrackClaimData.length > 0) {
                    sessionStorage.setItem("trackdetails", JSON.stringify(resp));
                    window.location.href = replaceDomain(document.querySelector(".claim-banner-form #trackButton").getAttribute("data-journey-page"));
                    // window.location.href = 'http://localhost:9502' + document.querySelector(".claim-banner-form #trackButton").getAttribute("data-journey-page") + '.html';
                }
            } else {
                document.querySelector(".claim-banner-form__main-container .apierror").innerHTML = resp.errorStatus;
            }
            //renderClaimDetails(this.responseText);
        }
    });

    xhr.open("POST", apiConfig.gettrackclaimdata);
    xhr.setRequestHeader("Authorization", "Bearer " + access_token);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(JSON.stringify(data));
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

export function uploadomnidocs(access_token, element) {

    var inputfieldsubmitted = false;
    var responseObj = "";
    var inputElements = element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input");
    inputElements.forEach(function (inputElement) {
        if (inputElement.previousElementSibling.previousElementSibling.classList.contains('active-state')) {
            let file = inputElement.files[0];

            if (file) {
                let reader = new FileReader();

                reader.onload = function () {
                    let base64file = reader.result.split(',')[1]; // Extract base64 data
                    // console.log('base64file', base64file);

                    let appno = inputElement.getAttribute("data-appno");
                    let policyNumber = $('.track-claim-card__top-info').attr('data-policynumber')
                    let claimType = $('.type-of-claim .type-of-claimNumber').text();
                    let IDValue = $('.notificationNo').text()
                    let omniJson = {
                        esbOmniReq: {
                            "templateName": "Claims_CMS",
                            "fieldName": "Document_Purpose,Policy_Number,Document_Category,Policy_Type,ID_Type,ID_Value",
                            "fieldValue": "AttachDocument," + policyNumber + ",Customer_Requirement," + claimType + ",Notification Number," + IDValue,
                            "documentList": `D:/OmniDocs/generic_omni/${file.name}`,
                            "docList": inputElement.getAttribute("data-filetype").replaceAll(' ', '_') || "Others",
                        },
                        // esbOmniReq: { 
                        //     "templateName": "Claims_CMS", 
                        //     "fieldName": "Document_Purpose,Policy_Number,Document_Category,Policy_Type,ID_Type,ID_Value", 
                        //     "fieldValue": "AttachDocument,G0001580,Customer_Requirement,PMJJBY,Member ID,WEF67", 
                        //     "documentList": "D:/OmniDocs/generic_omni/Siyaram account statement.pdf", 
                        //     "docList": "Bank_AC_statement_of_Life_Assured_showing_the_Insurance_Premium_Debit" 
                        // },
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
                        // console.log(resp);
                        responseObj = resp;
                        let fileName = inputElement.getAttribute("data-filetype").replaceAll(' ', '_');
                        submitFn(responseObj, inputfieldsubmitted, element, fileName);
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

function submitFn(responseObj, inputfieldsubmitted, element, fileName) {
    var registerDataValue = sessionStorage.getItem("trackclaim");
    registerDataValue = JSON.parse(registerDataValue);
    if (inputfieldsubmitted == true) {
        element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input")[0].parentNode.parentNode.parentNode.parentNode.querySelector(".submit-button__button").innerHTML = "Submitted"
        // console.log(responseObj);
        if (element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input")[0].parentNode.parentNode.parentNode.parentNode.querySelector('.success-msg')) {
            element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input")[0].parentNode.parentNode.parentNode.parentNode.querySelector('.success-msg').remove();
        }
        let decryptedMsg = JSON.parse(aes.decrypt(secretKey, responseObj.responseJson.response));
        let successDiv = document.createElement('div');
        successDiv.className = 'success-msg'; // Add a class name if needed
        if (decryptedMsg.Omni_Response.hasOwnProperty('DocID')) {
            if (decryptedMsg.Omni_Response.DocID[0].hasOwnProperty('ID')) {
                if (decryptedMsg.Omni_Response.DocID[0].ID.includes(fileName)) {
                    if (registerDataValue.claimType.toLowerCase() == "pmjjby") {
                        $('.track-claim-card-doc-heading').css('display', 'none')
                        $('.track-claim-card__doc-input-wrapper').css('display', 'none')
                        $('.submit-button').css('display', 'none')
                    }
                    successDiv.textContent = "Document Successfully Submitted"; // Set the text content to the decrypted message
                } else {
                    successDiv.textContent = "document Not sent"; // Set the text content to the decrypted message
                }
            } else {
                console.log('Document Not Uploaded');
            }
        } else {
            console.log('Failed');
        }
        if (responseObj.responseJson.header.statusCode == 200 && responseObj.responseJson.header.responseMessage.toLowerCase() == "success") {
            element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input")[0].parentNode.parentNode.parentNode.parentNode.appendChild(successDiv);
        }
    }
}


export function callHyperTokenization() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        var data = new FormData();
        data.append("siteidentifier", "gift_city_token");
        /* var data = "grant_type=client_credentials&client_id=d2741c8f485740e1bba78cb8b4314eef&client_secret=MDBlYjJkZjItZjkyNi00YzllLWFlYWYtYTYwYTU2MDZmMmMy"; */

        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                resolve(access_token);
            }
        });

        xhr.open("POST", apiUrl);
        /* xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded"); */
        /* xhr.setRequestHeader("Authorization", "Basic ZDI3NDFjOGY0ODU3NDBlMWJiYTc4Y2I4YjQzMTRlZWY6TURCbFlqSmtaakl0WmpreU5pMDBZemxsTFdGbFlXWXRZVFl3WVRVMk1EWm1NbU15"); */

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in callTokenizationGetCustomerDetails:', error);
        reject(error);
    });
}


export function callHyperDataApi(access_token) {
    return new Promise(function (resolve, reject) {
        var requestData = getHyperPersonalizationData();

        var requestJson = {
            "requestJson":  {"data": aes.encrypt(secretKey,JSON.stringify(requestData))},
            "headerJson": {
                "TYK_Authorization": "Bearer " + access_token,
                "Content-Type": "application/json"
            }
        }

        let apiUrl = apiConfig.hyperdata;

        callPostAPI(apiUrl, requestJson)
            .then(function (resp) {
                if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                    var response = JSON.parse(aes.decrypt(secretKey,resp.responseJson.response));
                    resolve(response);
                } else {
                    reject(resp.responseJson.errorMessage);
                }
            })
            .catch(function (err) {
                console.error(err);
                reject(err);
            });
    });
}