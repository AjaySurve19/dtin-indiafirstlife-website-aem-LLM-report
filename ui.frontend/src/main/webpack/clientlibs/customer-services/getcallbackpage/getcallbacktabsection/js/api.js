import { isFormValid } from "../../../../navigationifl/header/js/validation";
import { openThankYouPopup } from "../js/getcallbacktab"

document.addEventListener('DOMContentLoaded', function () {
    let callBackButton = document.querySelector('.getcallback-tab-section .submit-feedback-btn')
    callBackButton.addEventListener('click', function (event) {
        var form = $(event.target).closest('.getcallback-tab-section');
        console.log(form);

        var formValidation = isFormValid(form);
        if (formValidation) {
            getTokenizationApiIFLI();
        } else {
            console.log("Form is not valid");
        }

    })
});

/* Tocken API Call Start */

export function getTokenizationApiIFLI() {
    let apiUrl = apiConfig.tokenization;
    var data = "grant_type=client_credentials";

    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var access_token = JSON.parse(this.responseText).access_token;
            getLeadCreationApi(access_token);
        }
    });

    xhr.open("POST", apiUrl);
    xhr.setRequestHeader("Authorization", "Basic NzQ3MDJkZDU0NzY5NDlkOWFjM2ExYjhmNGYzNWFhNGY6WWpFNU1HUTVNVFl0TlRSak9DMDBPV1V5TFdJeVlqSXRObVpoWXpJMllqUTNNVGhs");
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

    xhr.send(data);
}

/* Token API Call End */


/* Lead Creation API Call */
export function getLeadCreationApi(access_token) {

    var requestData = generateLeadCreationRequest();
    var requestJson = {
        "requestJson": requestData,
        "headerJson": {
            "Authorization": "Bearer " + access_token
        }
    }

    let apiUrl = apiConfig.leadCreation
    callPostAPI(apiUrl, requestJson).then(function (resp) {
        if (resp.statusCode == 200 && resp.responseJson.IsSuccess == true) {
            openThankYouPopup();
        }
    }).catch(function (err) {
        console.error(err);
    });
}

function generateLeadCreationRequest() {
    var req = {};

    var divsWithDataAttributes = document.querySelectorAll('.getcallback-tab-section [data-key]');

    divsWithDataAttributes.forEach(function (input) {

        var dataKey = input.getAttribute('data-key');
        if (input.value || input.innerText) {
            var inputValue = input.value ? input.value : input.innerText;
            if (dataKey && inputValue) {
                req[dataKey] = inputValue;
            }
        }

        console.log("Data Attribute: " + dataKey);
    });
    console.log(req);

    var obj = {};
    req.source = "Portal",
        req.middlename = "",
        req.lastname = "Ram"
    req.income = 20000,
        req.AnnualSavingsRequiredforCRM = "",
        req.applicationno = "",
        req.benefitoptions = "",
        req.city = "Chennai",
        req.DeductionUnder80C = "",
        req.DND = true,
        req.isCustomerOnPortal = false,
        req.IsHNI = false,
        req.IsNRI = false,
        req.leadForm = "",
        req.NetGapinRetirementCorpus = "",
        req.Newsletter = true,
        req.paymentfrequency = "",
        req.pincode = "",
        req.premium = "",
        req.premiumfrequency = "",
        req.productname = "",
        req.quoteid = "",
        req.rapidLeadId = "",
        req.staffDetails = "",
        req.state = "",
        req.sumAssuredAmount = "",
        req.utm_campaign = "",
        req.utm_content = "",
        req.utm_medium = "",
        req.VisitorID = ""
    return req;
}