import { generateLeadCreationRequest , updateGenerateLeadCreationRequest } from "../js/biz"
import { openThankYouPopup } from "../js/getcallbacktab";
import { closeBookTimePopup } from "../../../../customer-service/popup/js/popup";
import { getCallBackButtons } from "../js/analytics";
import { bookaCallButton } from "../js/analytics";

/* Tocken API Call Start */

export function callTokenizationApiIFLI(bookCallData) {
    if (globalThis.__bookNowApiInFlight) {
        return;
    }
    globalThis.__bookNowApiInFlight = true;
    let apiUrl = apiConfig.tokenbasedapi;
   // var data = "grant_type=client_credentials";
   var data = new FormData();
    data.append("siteidentifier", "api_sf_tokenization");
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var access_token = JSON.parse(this.responseText).access_token;
            getLeadCreationApi(access_token , bookCallData);
        }
    });

    xhr.open("POST", apiUrl);
    // xhr.setRequestHeader("Authorization", "Basic NzQ3MDJkZDU0NzY5NDlkOWFjM2ExYjhmNGYzNWFhNGY6WWpFNU1HUTVNVFl0TlRSak9DMDBPV1V5TFdJeVlqSXRObVpoWXpJMllqUTNNVGhs");
    // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

    xhr.send(data);
}

/* Token API Call End */


/* Lead Creation API Call */
function getLeadCreationApi(access_token , bookCallData) {

    var requestData = generateLeadCreationRequest();
    if(bookCallData){
        requestData = updateGenerateLeadCreationRequest(requestData , bookCallData);
    }
    var requestJson = {
        "requestJson": requestData,
        "headerJson": {
            "Authorization": "Bearer " + access_token
        }
    }

    let apiUrl = apiConfig.leadCreation;
    let apiError = document.querySelector('.getcallback-tab-section .api-error');
    callPostAPI(apiUrl, requestJson).then(function (resp) {
        if(  document.querySelector('.iflloader-section')!="")
        {
            document.querySelector('.iflloader-section').style.display="none";

        }
        if (resp.statusCode == 200 && resp.responseJson.IsSuccess == true) {
            openThankYouPopup();
            /* Close Book time Popup */
            if(bookCallData){
                bookaCallButton(bookCallData.target);
                closeBookTimePopup();
            }
            else{
                var analyticsElem = document.querySelector('.getcallback-tab-section .submit-feedback-btn');
                getCallBackButtons(analyticsElem);
            }
            /* clear inputs Book a time Popup */
            /* clearBookTimePopupValues();  */
            if(apiError.style.display == 'block'){
                apiError.style.display = 'none';
            }
        }else{
            if(resp.responseJson.error){
                apiError.textContent = resp.responseJson.error;
                apiError.style.display = 'block';
            }else{
                apiError.style.display = 'block';
            }
        }
        globalThis.__bookNowApiInFlight = false;
    }).catch(function (err) {
        console.error(err);
        globalThis.__bookNowApiInFlight = false;
    });
}
