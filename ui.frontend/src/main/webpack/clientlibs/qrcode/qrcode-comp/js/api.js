export function ifscCodeToken() {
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
        console.error('Error in ifscCodeToken:', error);
        reject(error);
    });
}

export function ifscCodeDetails(access_token, ifscCodeValue) {
    return new Promise(function (resolve, reject) {
        console.log('ifscCodeValue', ifscCodeValue);


        var requestData = {
            "ifscCode": ifscCodeValue
        }

        var requestJson = {
            "requestJson": {
                "data": aes.encrypt(secretKey, JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": "Bearer " + access_token,
            }
        }

        // if (document.querySelector('.iflloader-section') != "") {
        //     document.querySelector('.iflloader-section').style.display = "block";

        // }

        let apiUrl = apiConfig.getQrCodeMasterDetails;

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

    }).catch(function (error) {
        console.error('Error in qrBranchFn:', error);
        reject(error);
    });
}

export function qrBranchFn(branchCodeDetails) {
    return new Promise(function (resolve, reject) {
        console.log('branchCode', branchCodeDetails);


        var requestData = {
            "qrbranchCode": branchCodeDetails.branchCode
        }

        var requestJson = {
            "requestJson": {
                "data": aes.encrypt(secretKey, JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": "Basic Qk9CQVBJOmFwaWJvYkAxMjM=",
            }
        }

        // if (document.querySelector('.iflloader-section') != "") {
        //     document.querySelector('.iflloader-section').style.display = "block";

        // }

        // let apiUrl = apiConfig.qrBranchDetails;
        let apiUrl = "https://apig.indiafirstlife.com/api_fetchqrbranchdetails/";

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                // if (document.querySelector('.iflloader-section') != "") {
                //     document.querySelector('.iflloader-section').style.display = "none";
                // }

                var response = aes.decrypt(secretKey, resp.responseJson.response);
                response = JSON.parse(response);
                resolve(response, branchCodeDetails);
            } else {
                reject(resp.responseJson.errorMessage);
            }
        }).catch(function (err) {
            console.error(err);
        });

    }).catch(function (error) {
        console.error('Error in qrBranchFn:', error);
        // reject(error);
    });
}

export function lmsLeadCreation() {
    return new Promise(function (resolve, reject) {

        let firstName = document.getElementById('firstName').value;
        let lastName = document.getElementById('lastName').value;
        let mobileNumber = document.getElementById('mobileNumber').value;
        let email = document.getElementById('email').value;

        let salutationName = document.querySelector('.qrcode-form .salutationDropdown .selectedText').textContent.trim();
        if (salutationName === "Select") {
            salutationName = null;
        }

        let productName = document.querySelector('.qrcode-form .productDropdown .selectedText').textContent.trim();
        if (productName === "Select") {
            productName = null;
        }

        let staffName = document.querySelector('.qrcode-form .staffDropdown .selectedText').textContent.trim();
        if (staffName === "Select") {
            staffName = null;
        }

        let obj = JSON.parse(document.querySelector('.qrcode-form .staffDropdown .selectedText').dataset.obj)

        let currentDate = new Date();

        var requestData = {
            "SPCode": obj.spCode,
            "Email": email,
            "ProductName": productName,
            "UploadBill": "",
            "ApplicationRemarks": "",
            "ChannelCode": obj.channelCode,
            "ModifiedBy": bmCode,
            "Reason": "",
            "AgencyLead": "",
            "LeadStatus": "New Customer",
            "LeadTypeName": "",
            "MeetingStartDateTime": currentDate,
            "VehicleTypeName": "",
            "IsClaimRequired": false,
            "AlternateNo": "",
            "Remarks": "",
            "EngagmentName": "",
            "ISleadHasMeeting": false,
            "SPTypeName": "",
            "BillFileName": "",
            "LeadSourceName": "QRCode",
            "MobileNo": mobileNumber,
            "PremiumCollected": 0,
            "AdvisorName": "",
            "CreatedBy": bmCode,
            "FirstName": firstName,
            "Applicationno": "",
            "ActivityID": 0,
            "SourceName": "QRCODE",
            "IncomeGroup": "",
            "SalutationName": salutationName,
            "LGCode": obj.lgCode,
            "AssignedTo": bmCode,
            "ExpectedPremium": 0,
            "Profession": "",
            "Campaign": "QR",
            "PriorityName": "Hot",
            "TransportMode": "",
            "LastName": lastName,
            "OtherReason": "",
            "MeetingEndDateTime": currentDate,
            "MeetingDuration": 0,
            "BranchCode": branchCode,
            "Location": ""
        }

        var requestJson = {
            "requestJson": {
                "data": aes.encrypt(secretKey, JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": "Basic QVBJX1BPUlRBTDphcGlwb3J0YWxAMTIz",
            }
        }

        // if (document.querySelector('.iflloader-section') != "") {
        //     document.querySelector('.iflloader-section').style.display = "block";
        // }

        let apiUrl = apiConfig.lmsLeadCreation;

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
    }).catch(function (error) {
        console.error('Error in qrBranchFn:', error);
        reject(error);
    });
}