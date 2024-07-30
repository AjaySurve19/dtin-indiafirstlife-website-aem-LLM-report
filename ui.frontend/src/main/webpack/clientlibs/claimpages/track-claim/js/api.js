import { replaceDomain } from '../../../common/common-style/js/replace-domain.js';
import { renderClaimDetails } from './render.js'

// document.addEventListener('DOMContentLoaded', function () {
//     if (sessionStorage.hasOwnProperty("trackclaim")) {
//         trackdarapitoken();
//     }
// })

export function trackdarapitoken() {

    var data = new FormData();
    data.append("siteidentifier", "api_darapi_tokengenerate");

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
    let data = sessionStorage.getItem("trackclaim");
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
            if (resp.hasOwnProperty("getTrackClaimData")) {
                if (resp.getTrackClaimData.length > 0) {
                    sessionStorage.setItem("trackdetails", this.responseText);
                    window.location.href =replaceDomain(document.querySelector(".claim-banner-form #trackButton").getAttribute("data-journey-page"));
                }
            } else {
                document.querySelector(".claim-banner-form__main-container .apierror").innerHTML = resp.errorStatus;
            }
            //renderClaimDetails(this.responseText);
        }
    });

    xhr.open("POST", apiConfig.track_claim_status);
    xhr.setRequestHeader("Authorization", "Bearer " + access_token);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(data);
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
            uploadomnidocs(access_token,element);
        }
    });

    xhr.open("POST",apiConfig.tokenbasedapi);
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
                    // let omniJson = {
                    //     "esbOmniReq": {
                    //         "templateName": "Claims",
                    //         "fieldName": "Application_number,FPC_Code",
                    //         "fieldValue": appno + ",STH01",
                    //         "documentList": "D:/OmniDocs/generic_omni/" + file.name,
                    //         "docList": inputElement.getAttribute("data-filetype")
                    //     },
                    //     "doc": base64file
                    // };

                    let omniJson = {
                        esbOmniReq: {
                            templateName: "Claims_CMS",
                            fieldName: "Document_Purpose,Policy_Number,Document_Category,Policy_Type,ID_Type,ID_Value",
                            fieldValue: fieldvalue,
                            fieldValue:"AttachDocument,G0001580,Customer_Requirement,PMJJBY,Member ID,WEF67",
                            documentList: `D:/OmniDocs/generic_omni/${file.name}`,
                            docList: inputElement.getAttribute("data-filetype") || "Others",
                        },
                        doc: base64file,
                    };

                    let encryptReqjson = aes.encrypt(secretKey,JSON.stringify(omniJson));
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
                        if (inputfieldsubmitted == true) {
                            element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input")[0].parentNode.parentNode.parentNode.parentNode.querySelector(".submit-button__button").innerHTML = "Submitted"
                            // console.log(responseObj);
                            if (element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input")[0].parentNode.parentNode.parentNode.parentNode.querySelector('.success-msg')) {
                                element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input")[0].parentNode.parentNode.parentNode.parentNode.querySelector('.success-msg').remove();
                            }
                            let decryptedMsg = JSON.parse(aes.decrypt(secretKey,responseObj.responseJson.response));
                            let successDiv = document.createElement('div');
                            successDiv.className = 'success-msg'; // Add a class name if needed
                            if (decryptedMsg.Doc_Status.includes('success')) {
                                successDiv.textContent = decryptedMsg.Omni_Response; // Set the text content to the decrypted message
                            } else {
                                successDiv.textContent = decryptedMsg.Doc_Status; // Set the text content to the decrypted message
                            }
                            if (responseObj.responseJson.header.statusCode == 200 && responseObj.responseJson.header.responseMessage.toLowerCase() == "success") {
                                element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input")[0].parentNode.parentNode.parentNode.parentNode.appendChild(successDiv);
                            }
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
    if (inputfieldsubmitted == true) {
        element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input")[0].parentNode.parentNode.parentNode.parentNode.querySelector(".submit-button__button").innerHTML = "Submitted"
        // console.log(responseObj);
        if (element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input")[0].parentNode.parentNode.parentNode.parentNode.querySelector('.success-msg')) {
            element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input")[0].parentNode.parentNode.parentNode.parentNode.querySelector('.success-msg').remove();
        }
        let decryptedMsg = JSON.parse(aes.decrypt(secretKey,responseObj.responseJson.response));
        let successDiv = document.createElement('div');
        successDiv.className = 'success-msg'; // Add a class name if needed
        successDiv.textContent = decryptedMsg.Omni_Response; // Set the text content to the decrypted message
        if (responseObj.responseJson.header.statusCode == 200 && responseObj.responseJson.header.responseMessage.toLowerCase() == "success") {
            element.currentTarget.parentElement.previousSibling.querySelectorAll(".input_wrapper input")[0].parentNode.parentNode.parentNode.parentNode.appendChild(successDiv);
        }
    }

}