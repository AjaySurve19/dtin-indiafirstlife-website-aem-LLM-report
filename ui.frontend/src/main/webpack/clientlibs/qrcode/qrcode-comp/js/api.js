export function IfscAPIFn() {
    return new Promise(function (resolve, reject) {
        console.log('new');
    }).catch(function (error) {
        console.error('Error in IfscAPIFn:', error);
        reject(error);
    });
}

export function qrBranchFn() {
    return new Promise(function (resolve, reject) {

        var requestData = {
            "qrbranchCode": "A0003"
        }

        var requestJson = {
            "requestJson": {
                "data": aes.encrypt(secretKey, JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": "Bearer " + access_token,
            }
        }

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

        }

        let apiUrl = apiConfig.qrBranchDetails;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }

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

export function lmsLeadCreation() {
    return new Promise(function (resolve, reject) {
        var requestData = {
            "SPCode": "B0088188",
            "Email": "rohan21100002g@gmail.com",
            "ProductName": "IndiaFirst Life Guaranteed Annuity Plan",
            "UploadBill": "",
            "ApplicationRemarks": "",
            "ChannelCode": "BAZH0003",
            "ModifiedBy": "100002",
            "Reason": "",
            "AgencyLead": "",
            "LeadStatus": "New Customer",
            "LeadTypeName": "",
            "MeetingStartDateTime": "2024-09-04T16:55:17",
            "VehicleTypeName": "",
            "IsClaimRequired": true,
            "AlternateNo": "",
            "Remarks": "",
            "EngagmentName": "",
            "ISleadHasMeeting": true,
            "SPTypeName": "",
            "BillFileName": "",
            "LeadSourceName": "QRCode",
            "MobileNo": "9082574204",
            "PremiumCollected": 0,
            "AdvisorName": "",
            "CreatedBy": "1005970",
            "FirstName": "Ajay2",
            "Applicationno": "",
            "ActivityID": 0,
            "SourceName": "QRCODE",
            "IncomeGroup": "",
            "SalutationName": "Mr",
            "LGCode": "B0092893",
            "AssignedTo": "100002",
            "ExpectedPremium": 0,
            "Profession": "",
            "Campaign": "QR",
            "PriorityName": "Hot",
            "TransportMode": "",
            "LastName": "Jadhav",
            "OtherReason": "",
            "MeetingEndDateTime": "2024-09-04T16:55:17",
            "MeetingDuration": 0,
            "BranchCode": "B3370",
            "Location": ""
        }

        var requestJson = {
            "requestJson": {
                "data": aes.encrypt(secretKey, JSON.stringify(requestData))
            },
            "headerJson": {
                "Authorization": "Bearer " + access_token,
            }
        }

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";

        }

        let apiUrl = apiConfig.qrBranchDetails;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }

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