import { generateGetCustomerDetailsRequest } from "../js/biz";
import { generateCreateCaseRequest, updateCreateCaseRequest } from "../js/biz";
import { openThankYouPopup } from "../js/getcallback";
import { customerPolicyDetailsHtmlTemplate } from "../js/render";
import { closeBookTimePopup } from "../../../../customer-service/popup/js/popup";
import { feedbackFormButton } from "../js/analytics";

/* Token getcustomerdetails API Call Start */
export function callTokenizationGetCustomerDetails(analyticsElem) {
    // let apiUrl = apiConfig.tokenizationGetCustomerDetails;
    // var data = "grant_type=client_credentials";
    let apiUrl = apiConfig.tokenbasedapi;
    var data = new FormData();
    data.append("siteidentifier", "tokenizationGetCustomerDetails");
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var access_token = JSON.parse(this.responseText).access_token;
            callGetCustomerDetailsApi(access_token, analyticsElem);
        }
    });

    xhr.open("POST", apiUrl);
    //xhr.setRequestHeader("Authorization", "Basic ZDlhNmMyMjcwNmE4NDlmM2IxZmNiZWM2YTE0MjgxMjU6TkRkbU56SXdPVGd0Wm1Rd1pDMDBabVZqTFRreE1XWXRNRFV5WkRrM1ptSTNNMlEw");
    // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

    xhr.send(data);
}

/* get customer Details API Call */
function callGetCustomerDetailsApi(access_token, analyticsElem) {

    var requestData = generateGetCustomerDetailsRequest();

    var requestJson = {
        "requestJson": { "data": dataAes.encrypt(JSON.stringify(requestData)) },
        "headerJson": {
            "Authorization": "Bearer " + access_token
            //"encryptedIsFalse":"true"
        }
    }

    let apiUrl = apiConfig.getCustomerDetails;
    let apiError = document.querySelector('.getcallback-container .getcustomerdetails-error');
    callPostAPI(apiUrl, requestJson).then(function (resp) {
        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "none";
            document.body.style.overflow = 'auto';



        }

        if (resp.statusCode == 200) {

            var resp = dataAes.decrypt(resp.responseJson.data);
            resp = JSON.parse(resp);
            if (resp.success == 'true') {
                if (!resp.getPolicySummaryResponse) {
                    apiError.textContent = resp.message;
                    apiError.style.display = 'block';
                    // var fetchbutton = document.querySelector('.fetch-details-btn');
                    // if (fetchbutton) {
                    //   fetchbutton.style.backgroundColor = '#19417A';
                    // }
                } else {
                    customerPolicyDetailsHtmlTemplate(resp);
                    document.querySelector(".hidden-block").style.display = "block";
                    if (apiError.style.display == 'block') {
                        apiError.style.display = 'none';
                    }
                    feedbackFormButton(analyticsElem);
                }
            }
        } else {
            if (resp.responseJson.error) {
                apiError.textContent = resp.error;
                apiError.style.display = 'block';
            } else {
                apiError.style.display = 'block';
            }
        }
    }).catch(function (err) {
        console.error(err);
    });
}


/* Token createcase API Call Start */
export function callTokenizationCreateCaseApi(bookCallData) {
    // let apiUrl = apiConfig.tokenization;
    // var data = "grant_type=client_credentials";
    let apiUrl = apiConfig.tokenbasedapi;
    var data = new FormData();
    data.append("siteidentifier", "api_sf_tokenization");
        if (globalThis.__bookNowApiInFlight) {
            return;
        }
        globalThis.__bookNowApiInFlight = true;
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var access_token = JSON.parse(this.responseText).access_token;
            callCreateCaseApi(access_token, bookCallData);
        }
    });

    xhr.open("POST", apiUrl);
    // xhr.setRequestHeader("Authorization", "Basic NzQ3MDJkZDU0NzY5NDlkOWFjM2ExYjhmNGYzNWFhNGY6WWpFNU1HUTVNVFl0TlRSak9DMDBPV1V5TFdJeVlqSXRObVpoWXpJMllqUTNNVGhs");
    // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

    xhr.send(data);
}

/* createcase API Call */
function callCreateCaseApi(access_token, bookCallData) {

    var requestData = generateCreateCaseRequest();
    if (bookCallData) {
        requestData = updateCreateCaseRequest(requestData, bookCallData);
    }

    var requestJson = {
        "requestJson": requestData,
        "headerJson": {
            "Authorization": "Bearer " + access_token
        }
    }

    let apiUrl = apiConfig.createcase_sf;
    let apiError = document.querySelector('.getcallback-container .createcaseapi-error');
    callPostAPI(apiUrl, requestJson).then(function (resp) {
        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "none";
            document.body.style.overflow = 'auto';


        }
        if (resp.statusCode == 200 && resp.responseJson.hasOwnProperty('success')) {
            openThankYouPopup();
            /* Close Book time Popup */
            if (bookCallData) {
                closeBookTimePopup();
            }
            /* clear inputs Book a time Popup */
            /* clearBookTimePopupValues();  */
            if (apiError.style.display == 'block') {
                apiError.style.display = 'none';
            }
        } else {
            if (resp.responseJson.error) {
                if (document.querySelector("#askopenpopup").style.display == 'block') {
                    document.querySelector("#askopenpopup").style.display = "none";
                }
                apiError.textContent = resp.responseJson.error;
                apiError.style.display = 'block';
            } else {
                apiError.style.display = 'block';
            }
        }
            globalThis.__bookNowApiInFlight = false;
    }).catch(function (err) {
        console.error(err);
            globalThis.__bookNowApiInFlight = false;
    });
}