import { generateSurrenderFormRequest } from "./biz";

export function callGetFSurrenderForm(access_token) {
    // return new Promise(function (resolve, reject) {
    //     var requestData = generateSurrenderFormRequest();
    //     if (document.querySelector('.iflloader-section') != "") {
    //         document.querySelector('.iflloader-section').style.display = "block";
    //       }
    //     var requestJson = {
    //         "requestJson": requestData,
    //         "headerJson": {
    //             "Authorization": "Basic QVBJX1BPUlRBTDphcGlwb3J0YWxAMTIz"
    //         }
    //     };
    //     let apiUrl = apiConfig.commoncoi;
    //     callPostAPI(apiUrl, requestJson).then(function (resp) {
    //         if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
    //             var response = resp.responseJson;
    //             resolve(response);
    //         } else {
    //             reject(resp);
    //         }
    //     }).catch(function (err) {
    //         console.error(err);
    //     });
    // });
    return new Promise(function (resolve, reject) {
        var requestData = generateSurrenderFormRequest();
        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";
        }
        var requestJson = {
            "requestJson": {
                data: dataAes.encrypt(JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": `Bearer ${access_token}`
            }
        };
        let apiUrl = apiConfig.getGroupCoiDetails;
        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                var response = resp.responseJson.data;
                response = dataAes.decrypt(response);
                resolve(JSON.parse(response));
            } else {
                reject(resp);
            }
        }).catch(function (err) {
            console.error(err);
        });
    });
}
export function groupDetailsTokan() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        var data = new FormData();
        data.append("siteidentifier", "api_coi_tokenization");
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
        console.error('Error in ifscCodeToken:', error);
        reject(error);
    });
}

export function getCoiWebDataToken() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        var data = new FormData();
        data.append("siteidentifier", "WebsiteToken");
        var xhr = new XMLHttpRequest();
        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var access_token = JSON.parse(this.responseText).access_token;
                resolve(access_token);
                // coiPdfGen(access_token)
            }
        });
        xhr.open("POST", apiUrl);
        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in ifscCodeToken:', error);
        reject(error);
    });
}

export function coiPdfGen(access_token, requestData) {
    return new Promise(function (resolve, reject) {
        // var requestData = {
        //     "triggerName": "IFL_OnDemand_GTL",
        //     "to": [],
        //     "cc": [],
        //     "bcc": [],
        //     "mobileNumber": "",
        //     "communicationCode": "0",
        //     "attachementRequired": "yes",
        //     "isPdfRequired": true,
        //     "data": {
        //         "HeaderName": "Example Header",
        //         "UIN": "123456789",
        //         "Address": "123 Example Street, City, Country",
        //         "MobileNo": "+1234567890",
        //         "MasterPolicyholderName": "John Doe",
        //         "MasterPolicyNo": "MP123456789",
        //         "BaseSumAssured": "500000",
        //         "BasePremiumPaid": "15000",
        //         "PremiumPayingFrequency": "Annual",
        //         "COINumber": data.getGroupCoiResponse.data[0].coiNo,
        //         "MemberNumber": "M123456",
        //         "MemberAge": "35",
        //         "JointMemberName": "Yes",
        //         "JointMemberDOB": "1985-01-15",
        //         "DateOfBirth": "1990-05-20",
        //         "Gender": "Male",
        //         "NomineeName": "Jane Doe",
        //         "PercentageShare": "100%",
        //         "AgeOfNominee": "30",
        //         "RelationshipOfNominee": "Spouse",
        //         "AppointeeName": "N/A",
        //         "RelationshipOfAppointee": "N/A",
        //         "JointLifeSumAssured": "250000",
        //         "GroupCriticalRiderSumAssured": "100000",
        //         "GroupCriticalRiderPremium": "2000",
        //         "GroupDisabilityRiderSumAssured": "100000",
        //         "GroupDisabilityRiderPremium": "100000",
        //         "GroupAdditionalTermRiderSumAssured": "100000",
        //         "GroupAdditionalTermRiderPremium": "100000",
        //         "GroupAdditionalSpouseRiderSumAssured": "100000",
        //         "GroupAdditionalSpouseRiderPremium": "100000",
        //         "GroupProtectionAccidentalRiderSumAssured": "100000",
        //         "GroupProtectionAccidentalRiderPremium": "100000",
        //         "GroupProtectionTerminalRiderSumAssured": "100000",
        //         "GroupProtectionTerminalRiderPremium": "100000",
        //         "TotalRiderPremium": "100000",
        //         "TotalPremium": "100000"
        //     }
        // };
        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";
        }
        var requestJson = {
            "requestJson": {
                data: aes.encrypt(secretKey, JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": `Bearer ${access_token}`
            }
        };
        // let apiUrl = apiConfig.getGroupCoiDetails;
        let apiUrl = "https://uatgcpapi.indiafirstlife.com/website_data/getFciWebhookDetails"; // chnage for auth and prod
        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {

                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }

                var responseData = resp.responseJson.response;
                responseData = JSON.parse(aes.decrypt(secretKey, responseData));
                resolve(responseData);
            } else {

                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }

                reject(resp);
            }
        }).catch(function (err) {
            console.error(err);
        });
    });
}