import { renderReceipt } from "./policy-receipt";

/**Get Policy Detail Token for User Screen */
export function callTokenizationpolicyDetails(resultValue) {

    let apiUrl = apiConfig.tokenbasedapi;
    // var data = "grant_type=client_credentials";
    var data = new FormData();
    data.append("siteidentifier", "tokenizationGetPolicyDetails");
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var token = JSON.parse(this.responseText).access_token;
            callPolicyApi(token, resultValue);
        }
    });

    xhr.open("POST", apiUrl);
    xhr.send(data);
}
/**Get Policy Detail Fetch data for User Screen */
function callPolicyApi(access_token, resultValue) {

    // Get the current URL of the page
    // const currentUrl = window.location.href;
    // const searchParams = new URLSearchParams(new URL(currentUrl).search.replace(/\+/g, '$' + "+".charCodeAt() + '$'));
    // let resultValue = searchParams.get('PolicyNo');

    var requestData = {
        "applicationNumber": "",
        "policyNumber": resultValue,
        "clientDetails": "yes"
    }

    var requestJson = {
        "requestJson": { "data": dataAes.encrypt(JSON.stringify(requestData)) },
        "headerJson": {
            "Authorization": "Bearer " + access_token
        }
    }

    if (document.querySelector('.iflloader-section') != "") {
        document.querySelector('.iflloader-section').style.display = "block";
    }

    let apiUrl = apiConfig.getPolicyDetailsNDP;

    callPostAPI(apiUrl, requestJson).then(function (resp) {

        var resp = JSON.parse(dataAes.decrypt(resp.responseJson.data))
        if (resp.statusCode == 200 && !resp.errorMessage) {
            if (document.querySelector('.iflloader-section') != "") {
                document.querySelector('.iflloader-section').style.display = "none";
            }
            renderReceipt(resp)
            // console.log(resp);

        }
    }).catch(function (err) {
        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "none";
        }
        console.error(err);
    });

}