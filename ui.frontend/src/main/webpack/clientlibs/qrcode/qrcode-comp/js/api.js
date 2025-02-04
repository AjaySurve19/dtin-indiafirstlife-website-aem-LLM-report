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
        $('.apiError').text('');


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
            $('.apiError').text('Something went wrong');
        });

    }).catch(function (error) {
        console.error('Error in qrBranchFn:', error);
        $('.apiError').text('Something went wrong');
        reject(error);
    });
}

export function qrBranchFn(branchCodeDetails) {
    return new Promise(function (resolve, reject) {
        console.log('branchCode', branchCodeDetails);
        $('.apiError').text('');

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
                        $('.staffDropdown .selectedText').html('Select');
                        $('.staffDropdown .selectedText').removeAttr('data-obj');
                        $('.staffDropdown .dropdown-content').html('');
                        const response = JSON.parse(xhr.responseText);
                        renderDropdown(response?.qrBranchList[0], branchCodeDetails);
                        localStorage.setItem('obj', JSON.stringify(response.qrBranchList[0]))
                        resolve(response); // Resolve the promise with the response
                    } catch (error) {
                        console.error('Error parsing response:', error);
                        reject(error); // Reject if parsing fails
                    }
                } else {
                    $('.apiError').text('Something went wrong');
                    console.error('Request failed with status:', xhr.status);
                    reject(new Error(`Request failed with status: ${xhr.status}`)); // Reject if the request failed
                }
            }
        };

        xhr.send(requestData);
    }).catch(function (error) {
        console.error('Error in qrBranchFn:', error);
        $('.apiError').text('Something went wrong');
        // Optionally, you can rethrow the error if you want it to propagate
        throw error; // Rethrowing if necessary
    });
}

export function lmsLeadCreation() {
    return new Promise((resolve, reject) => {

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";
        }
        $('.apiError').text('');

        let firstName = document.getElementById('firstName').value;
        let lastName = document.getElementById('lastName').value;
        let mobileNumber = document.getElementById('mobileNumber').value;
        let email = document.getElementById('email').value;

        let salutationName = document.querySelector('.qrcode-form .salutationDropdown .selectedText').textContent.trim();
        if (salutationName === "Select") salutationName = null;

        let productName = document.querySelector('.qrcode-form .productDropdown .selectedText').textContent.trim();
        if (productName === "Select") productName = null;

        let staffName = document.querySelector('.qrcode-form .staffDropdown .selectedText').textContent.trim();
        if (staffName === "Select") staffName = null;

        // Check if the `.staffDropdown` is visible
        const staffDropdown = document.querySelector('.qrcode-form .staffDropdown');
        let isVisible = staffDropdown && staffDropdown.offsetParent !== null; // Ensure the element is visible

        // const branchCodeEle = document.querySelector('.qrcode-form .branchCode');
        // if (branchCodeEle !== null) {
        //     isVisible = branchCodeEle && branchCodeEle.offsetParent !== null; // Ensure the element is visible
        // }

        let obj = null;

        if (isVisible) {
            // Try to get the object from the `data-obj` attribute of `.selectedText`
            const selectedText = staffDropdown.querySelector('.selectedText');
            if (selectedText && selectedText.dataset.obj) {
                try {
                    obj = JSON.parse(selectedText.dataset.obj);
                } catch (e) {
                    console.error('Error parsing data-obj attribute:', e);
                }
            }
        } else {
            // If the element is not visible, try to retrieve `obj` from localStorage
            const storedObj = localStorage.getItem('obj');
            if (storedObj) {
                try {
                    const parsedObj = JSON.parse(storedObj);
                    obj = parsedObj;
                } catch (e) {
                    console.error('Error parsing object from localStorage:', e);
                }
            }
        }

        let currentDate = new Date();

        let branchCode = document.getElementById('branchCode');

        if (branchCode !== null && branchCode !== undefined) {
            branchCode = branchCode.value
        }

        // Validate required fields
        if (!firstName || !lastName || !mobileNumber || !email || !obj) {
            return reject(new Error('All fields must be filled.'));
        }

        let requestData = {
            "SPCode": obj.spcode ? obj.spcode : obj.spCode,
            // "SPCode": "B0088188",
            "Email": email,
            "ProductName": productName,
            "UploadBill": "",
            "ApplicationRemarks": "",
            "ChannelCode": obj?.channelcode ? obj?.channelcode : obj?.channelCode || obj?.channelCode,
            "ModifiedBy": obj?.bmcode ? obj?.bmcode : obj?.bdmAgentCode,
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
            "CreatedBy": obj?.bmcode ? obj?.bmcode : obj?.bdmAgentCode,
            "FirstName": firstName,
            "Applicationno": "",
            "ActivityID": 0,
            "SourceName": "QRCODE",
            "IncomeGroup": "",
            "SalutationName": salutationName,
            "LGCode": obj?.lgCode,
            "AssignedTo": obj?.bmcode ? obj?.bmcode : obj?.bdmAgentCode,
            "ExpectedPremium": 0,
            "Profession": "",
            "Campaign": "QR",
            "PriorityName": "Hot",
            "TransportMode": "",
            "LastName": lastName,
            "OtherReason": "",
            "MeetingEndDateTime": currentDate,
            "MeetingDuration": 0,
            "BranchCode": branchCode ? branchCode : obj?.branchcode,
            "Location": ""
        };

        let xhr = new XMLHttpRequest();
        let apiUrl = apiConfig.lmsLeadCreation;

        xhr.open("POST", apiUrl);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.setRequestHeader("Authorization", "Basic QVBJX1BPUlRBTDphcGlwb3J0YWxAMTIz");

        xhr.onreadystatechange = function () {
            if (xhr.readyState === 4) {
                if (xhr.status === 200) {
                    const response = JSON.parse(xhr.responseText);
                    resolve(response);
                    localStorage.removeItem('obj')
                } else {
                    if (document.querySelector('.iflloader-section') != "") {
                        document.querySelector('.iflloader-section').style.display = "none";
                    }
                    const response = JSON.parse(xhr.responseText);
                    $('.apiError').text(response?.Responsemessage);
                    // reject(new Error(`Request failed with status ${xhr.status}: ${xhr.statusText}`));
                }
            }
        };

        xhr.send(JSON.stringify(requestData));
    });
}
