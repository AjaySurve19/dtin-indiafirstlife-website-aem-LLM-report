import { renderDropdown } from "./render"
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

        const requestData = JSON.stringify({
            "qrbranchCode": branchCodeDetails.branchCode
        });

        const xhr = new XMLHttpRequest();
        const apiUrl = "https://api.indiafirstlife.com/api_fetchqrbranchdetails/";

        xhr.open("POST", apiUrl);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.setRequestHeader("Authorization", "Basic Qk9CQVBJOmFwaWJvYkAxMjM=");

        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4) {
                if (xhr.status >= 200 && xhr.status < 300) {
                    try {
                        const response = JSON.parse(xhr.responseText);
                        renderDropdown(response.qrBranchList, branchCodeDetails.branchCode);
                        resolve(response); // Resolve the promise with the response
                    } catch (error) {
                        console.error('Error parsing response:', error);
                        reject(error); // Reject if parsing fails
                    }
                } else {
                    console.error('Request failed with status:', xhr.status);
                    reject(new Error(`Request failed with status: ${xhr.status}`)); // Reject if the request failed
                }
            }
        };

        xhr.send(requestData);
    }).catch(function (error) {
        console.error('Error in qrBranchFn:', error);
        // Optionally, you can rethrow the error if you want it to propagate
        throw error; // Rethrowing if necessary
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
            "SPCode": obj.spcode,
            "Email": email,
            "ProductName": productName,
            "UploadBill": "",
            "ApplicationRemarks": "",
            "ChannelCode": obj.channelcode,
            "ModifiedBy": obj.bdmagentcode,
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
            "CreatedBy": obj.bdmagentcode,
            "FirstName": firstName,
            "Applicationno": "",
            "ActivityID": 0,
            "SourceName": "QRCODE",
            "IncomeGroup": "",
            "SalutationName": salutationName,
            "LGCode": obj.lgCode,
            "AssignedTo": obj.bdmagentcode,
            "ExpectedPremium": 0,
            "Profession": "",
            "Campaign": "QR",
            "PriorityName": "Hot",
            "TransportMode": "",
            "LastName": lastName,
            "OtherReason": "",
            "MeetingEndDateTime": currentDate,
            "MeetingDuration": 0,
            "BranchCode": obj.branchcode,
            "Location": ""
        }


        var xhr = new XMLHttpRequest();

        let apiUrl = apiConfig.lmsLeadCreation;
        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var response = JSON.parse(this.responseText);
                resolve(response);
            }
            else {
                reject(JSON.parse(this.responseText));
            }

        });
        xhr.open("POST", apiUrl);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.setRequestHeader("Authorization", "Basic QVBJX1BPUlRBTDphcGlwb3J0YWxAMTIz");
        xhr.send(JSON.stringify(requestData));
    }).catch(function (error) {
        console.error('Error in qrBranchFn:', error);
        reject(error);
    });
}