
export function loginapi(access_token) {
    // WARNING: For POST requests, body is set to null by browsers.
    var apiUrl = apiConfig.adauthenticationWebsite;
    var data = JSON.stringify({
        "AD_Authentication": {
            "UserName": document.querySelector(".loginformcomponent .policy-employee-login input").value,
            "SourceSystem": "PORTAL",
            "PassWord": document.querySelector(".loginformcomponent .password-employee-login input").value
        }
    });

    var encryptedData = JSON.stringify({ "data": aes.encrypt(secretKey,data)});

    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var encryptedResp = JSON.parse(this.responseText);
            var resp = JSON.parse(aes.decrypt(secretKey , encryptedResp.response));
            if (document.querySelector('.iflloader-section') != "") {
                document.querySelector('.iflloader-section').style.display = "none";
            }
            if (resp.hasOwnProperty('ADResponse')) {
                if (resp.ADResponse.response == true) {

                    window.location.href = document.querySelector(".loginformcomponent .loginformcomponent__getotpbutton input").getAttribute('data-login-redirect');
                } else {
                    document.querySelector(".loginformcomponent .loginformcomponent__rightsection .employeelogin-form-api-error").textContent = resp.ADResponse.value;
                }
            }
        }
    });

    xhr.open("POST", apiUrl);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("TYK_Authorization", `Bearer ${access_token}`);
    xhr.send(encryptedData);
}

export function loginToken() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        var data = new FormData();
        data.append("siteidentifier", "gift_city_token");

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
        console.error('Error in Token API:', error);
        reject(error);
    });
}