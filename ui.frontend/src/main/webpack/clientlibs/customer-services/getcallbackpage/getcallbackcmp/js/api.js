/* Tocken API Call Start */

export function getTokenizationApiIFLI() {
    let apiUrl = apiConfig.tokenization;
    var data = "grant_type=client_credentials";

    var xhr = new XMLHttpRequest();
    //xhr.withCredentials = true;

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            console.log(this.responseText);
        }
    });

    xhr.open("POST", apiUrl);
    xhr.setRequestHeader("Authorization", "Basic NzQ3MDJkZDU0NzY5NDlkOWFjM2ExYjhmNGYzNWFhNGY6WWpFNU1HUTVNVFl0TlRSak9DMDBPV1V5TFdJeVlqSXRObVpoWXpJMllqUTNNVGhs");
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    // WARNING: Cookies will be stripped away by the browser before sending the request.
    xhr.setRequestHeader("Cookie", "incap_ses_706_2901796=hy7iIloIEC6AUgPQYDjMCdkYoWUAAAAAZ3rChpeUjgaDd1s7FDFgpg==; visid_incap_2901796=2NKMY3ylQCKfepzvS5XXJEFpbWUAAAAAQUIPAAAAAACGxx/FQthPrq7vBAIGnss0; visid_incap_3029640=YpSR7fY4RgaFxyX4yq5D27y0gmUAAAAAQUIPAAAAAADPOlzRb4H9OWt0YuLP5/PW; incap_ses_706_2901796=nYdNFr2ghSM6RBrQYDjMCRs3oWUAAAAA6n0hEGybO81CBxSOnF7RTg==");

    xhr.send(data);

}

/* Tocken API Call End */


/* Lead Creation API Call */
export function getLeadCreationApi() {

    var formData = {};
    var requestData = generateLeadCreationRequest(formData);
    var requestJson = {
        "requestJson": requestData,
        "headerJson": {
            "Authorization": "Bearer " + bearerToken
        }
    }

    let apiUrl = apiConfig.leadCreation
    callPostAPI(apiUrl, requestJson).then(function (resp) {
        if (resp.readyState === 4) {
            console.log(this.responseText);
        }
    }).catch(function (err) {
        reject(err)
    });
}

function generateLeadCreationRequest(formData) {
    var req = {};
    var arr = [full, moble]
    var obj = {};
    req.source = "Portal",
        req.DOB = "27/10/1995",
        req.emailid = "karthi87604@orbitinnovations.com",
        req.firstname = "Karthik",
        req.middlename = "",
        req.lastname = "Ram",
        req.mobileNumber = "9578451352",
        req.income = 20000,
        req.gender = "Male",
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
        req.VisitorID = "",
        req.comment = "comment"
    return req;
}