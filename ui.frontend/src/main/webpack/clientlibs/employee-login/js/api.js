
export function loginapi() {
    // WARNING: For POST requests, body is set to null by browsers.
    var data = JSON.stringify({
        "AD_Authentication": {
            "UserName": document.querySelector(".loginformcomponent .policy-employee-login input").value,
            "SourceSystem": "PORTAL",
            "PassWord": document.querySelector(".loginformcomponent .password-employee-login input").value
        }
    });

    var xhr = new XMLHttpRequest();
    // xhr.withCredentials = true;

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            // console.log(this.responseText);
            var resp = JSON.parse(this.responseText);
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

    xhr.open("POST", "https://apig.indiafirstlife.com/api_adauthentication/");
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Authorization", "Basic QVBJX1NJTVBMSUZZOmFwaXNpbXBsaWZ5QDEyMw==");
    xhr.send(data);
}