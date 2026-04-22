export function giftCityToken() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        var data = new FormData();
        data.append("siteidentifier", "gift_city_token");
        /* var data = "grant_type=client_credentials&client_id=d2741c8f485740e1bba78cb8b4314eef&client_secret=MDBlYjJkZjItZjkyNi00YzllLWFlYWYtYTYwYTU2MDZmMmMy"; */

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
        /* xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded"); */
        /* xhr.setRequestHeader("Authorization", "Basic ZDI3NDFjOGY0ODU3NDBlMWJiYTc4Y2I4YjQzMTRlZWY6TURCbFlqSmtaakl0WmpreU5pMDBZemxsTFdGbFlXWXRZVFl3WVRVMk1EWm1NbU15"); */

        xhr.send(data);
    }).catch(function (error) {
        console.error('Error in callTokenizationGetCustomerDetails:', error);
        reject(error);
    });
}

export function giftCityGetOtp(access_token,email,policyNumber) {
    return new Promise(function (resolve, reject) {

        $(".gift-city #giftform .apierror").text('');
        var requestData = 
{
    "header": [
        {
            "SOURCE": "BuyOnlinePortal",
            "DESTINATION": "IONE",
            "REFID": "123",
            "SERVICEID": "PolicyLocator"
        }
    ],
    "data": [
        {
            "POLICYNUMBER": `${policyNumber}`,
            "Emailid": `${email}`
        }
    ],
    "userLogData": {
        "appId": "001",
        "stepId": 1,
        "uniqueId": "91384910",
        "apiName": "Policy Locator API"
    },
    "ESBOTP": {
        "generateOTP": {
            "OTPGenStatus": "gennew",
            "IP": "DAR",
            "TypeOfEvent": "DAR_CP_Email",
            "policyNumber": `${policyNumber}`,
            "Email": `${email}`
        }
    }
};
        var requestJson = {
            "requestJson":  {"data": aes.encrypt(secretKey,JSON.stringify(requestData))},
            "headerJson": {
                "TYK_Authorization": "Bearer " + access_token,
                "Content-Type": "application/json"
            }
        };

        let apiUrl = apiConfig.giftCityGetOtp;
        /* let apiError = document.querySelector('.otp-validation .api-error'); */

        callPostAPI(apiUrl, requestJson)
            .then(function (resp) {
                var decResp = JSON.parse(aes.decrypt(secretKey,resp.responseJson.response));
                if (resp.statusCode == 200 && decResp.statusCode == 200) {
                    resolve(resp);
                } else {
                    /* apiError.textContent = resp.responseJson.ESBOTP.ResponseStatus;
                    apiError.style.display = 'block'; */
                    // console.error(decResp?.message);
                    $(".gift-city #giftform .apierror").text(decResp?.message);
                    if (document.querySelector('.iflloader-section') != "") {
                        document.querySelector('.iflloader-section').style.display = "none";
                    }
                    reject();
                }
            })
            .catch(function (err) {
                console.error(err);
                reject(err);
            });
    });

}

export function giftCityVarifyOtp(access_token,email,policyNumber,otp) {
    return new Promise(function (resolve, reject) {
        $("#giftverifyotp .error-txt").text('');

        var requestData = 
{
    "header": [
        {
            "SOURCE": "BuyOnlinePortal",
            "DESTINATION": "IONE",
            "REFID": "123",
            "SERVICEID": "PolicyLocator"
        }
    ],
    "data": [
        {
            "POLICYNUMBER": `${policyNumber}`,
            "Emailid": `${policyNumber ? '' : email}`
        }
    ],
    "userLogData": {
        "appId": "001",
        "stepId": 1,
        "uniqueId": "91384910",
        "apiName": "Policy Locator API"
    },
    "ESBOTP": {
        "validateOTP": {
            "Email": `${email}`,
            "policyNumber": `${policyNumber}`,
            "OTPGenStatus": "val",
            "IP": "DAR",
            "OTP": `${otp}`,
            "TypeOfEvent": "DAR_CP_Email"
        }
    }
};
        var requestJson = {
            "requestJson":  {"data": aes.encrypt(secretKey,JSON.stringify(requestData))},
            "headerJson": {
                "TYK_Authorization": "Bearer " + access_token,
                "Content-Type": "application/json"
            }
        };

        let apiUrl = apiConfig.giftCityVarifyOtp;
        /* let apiError = document.querySelector('.otp-validation .api-error'); */

        callPostAPI(apiUrl, requestJson)
            .then(function (resp) {
                let decResp = JSON.parse(aes.decrypt(secretKey, resp.responseJson.response));
                if (resp.statusCode == 200 && decResp?.verifyOTP?.ResponseStatus?.includes("OTP Validated Successfully")) {
                    $("#giftverifyotp .error-txt").text('');
                    resolve(decResp);
                } else {
                    /* apiError.textContent = resp.responseJson.ESBOTP.ResponseStatus;
                    apiError.style.display = 'block'; */
                    if (document.querySelector('.iflloader-section') != "") {
                        document.querySelector('.iflloader-section').style.display = "none";
                    }
                    $("#giftverifyotp .error-txt").text(decResp?.responseStatus?.replace("_"," "));
                    reject();
                }
            })
            .catch(function (err) {
                console.error(err);
                reject(err);
            });
    });

}