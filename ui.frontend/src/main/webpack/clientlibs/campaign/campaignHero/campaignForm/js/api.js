import { giftcitysubmitNow } from "../../../../analytics/js/data-layer";
import { replaceDomain } from "../../../../common/common-style/js/replace-domain";

export function callTokenizationApiIFLI(autherizedMesg) {
    let apiUrl = apiConfig.tokenbasedapi;
    // var data = "grant_type=client_credentials";
    var data = new FormData();
    data.append("siteidentifier", "api_sf_tokenization");
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {

            // if (document.querySelector('.iflloader-section') != "") {
            //     document.querySelector('.iflloader-section').style.display = "none";

            // }
            var access_token = JSON.parse(this.responseText).access_token;
            getLeadCreationApi(access_token, autherizedMesg);
        }
    });

    xhr.open("POST", apiUrl);
    // xhr.setRequestHeader("Authorization", "Basic NzQ3MDJkZDU0NzY5NDlkOWFjM2ExYjhmNGYzNWFhNGY6WWpFNU1HUTVNVFl0TlRSak9DMDBPV1V5TFdJeVlqSXRObVpoWXpJMllqUTNNVGhs");
    // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

    xhr.send(data);
}

/* Token API Call End */



/* Lead Creation API Call */
function getLeadCreationApi(access_token, autherizedMesg) {

    let nameInput = document.querySelector('#fullname');
    let fullName = nameInput.value.trim();
    let spaceIndex = fullName.indexOf(' ');
    let firstName = spaceIndex !== -1 ? fullName.slice(0, spaceIndex) : fullName;
    let lastName = spaceIndex !== -1 ? fullName.slice(spaceIndex + 1, fullName.length) : '';

    let mobilevalue = document.querySelector('#mobnumber').value.trim()

    let datevalue = document.querySelector('#dateinput').value.trim()

    let emailid = document.querySelector('#email-input').value.trim()

    let incomevalue = document.querySelector('#incomeip').value.trim()

    let Occupationvalue = document.querySelector('.campaign-form .occupation-input .selectedText').textContent.trim();
    if (Occupationvalue === "Select") {
        Occupationvalue = null;
    }

    let educationvalue = document.querySelector('.campaign-form .education-select .selectedText').textContent.trim();
    if (educationvalue === "Select") {
        educationvalue = null;
    }

    let genderValue = document.querySelector('.campaign-form .gender-select .selectedText').textContent.trim();
    if (genderValue === "Select") {
        genderValue = null;
    }

    let countryCodeValue = document.querySelector('.campaign-form .countrycode-dropcont .selectedText').textContent.trim();
    if (countryCodeValue === "Select") {
        countryCodeValue = null;
    }
    countryCodeValue = countryCodeValue.split(' ')[1];


    var currentUrl = window.location.href;
    var searchParams = new URLSearchParams(new URL(currentUrl).search);
    let leadSource = 'Gift_city';

    if (searchParams.get("lead_source") != null) {
        leadSource = searchParams.get("lead_source");
    }
    if (document.querySelector('.campaign-form').dataset.leadsource != null && document.querySelector('.campaign-form').dataset.leadsource != undefined && !searchParams.get("lead_source")) {
        leadSource = document.querySelector('.campaign-form').dataset.leadsource;
    }

    let referenceValue = document.querySelector('.campaign-form .reference .selectedText')?.textContent.trim() || "";
    if (referenceValue === "Select") {
        referenceValue = null;
    }

    console.log(educationvalue, Occupationvalue, autherizedMesg);

    var requestData = {
        "source": leadSource,
        "DOB": datevalue,
        "emailid": emailid,
        "firstname": firstName,
        "middlename": "",
        "lastname": lastName,
        "mobileNumber": countryCodeValue + '-' + mobilevalue,
        "income": "",
        "gender": genderValue,
        "AnnualSavingsRequiredforCRM": "",
        "applicationno": "",
        "benefitoptions": "",
        "city": "",
        "DeductionUnder80C": "",
        "DND": false,
        "isCustomerOnPortal": false,
        "IsHNI": false,
        "IsNRI": false,
        "leadForm": leadSource,
        "NetGapinRetirementCorpus": "",
        "Newsletter": false,
        "paymentfrequency": "",
        "pincode": "",
        "premium": "",
        "premiumfrequency": "",
        "productname": "",
        "quoteid": "",
        "rapidLeadId": "",
        "staffDetails": "",
        "state": "",
        "sumAssuredAmount": "",
        "utm_campaign": searchParams.get("utm_campaign") != null ? searchParams.get("utm_campaign") : "",
        "utm_content": searchParams.get("utm_content") != null ? searchParams.get("utm_content") : "",
        "utm_medium": searchParams.get("utm_medium") != null ? searchParams.get("utm_medium") : "",
        "VisitorID": "",
        "comments": `${"Education:-" + educationvalue},${"Income:-" + incomevalue}, ${"Occupation:-" + Occupationvalue}, ${autherizedMesg}, ${"Reference:-" + referenceValue}`,
    }



    var requestJson = {
        "requestJson": requestData,
        "headerJson": {
            "Authorization": "Bearer " + access_token
        }
    }

    let apiUrl = apiConfig.leadCreation;
    let apiError = document.querySelector('.campaign-form-wrapper .api-error');
    callPostAPI(apiUrl, requestJson).then(function (resp) {

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "none";

        }

        if (resp.statusCode == 200 && resp.responseJson.IsSuccess == true) {
            window.location.href = replaceDomain(document.querySelector(".campaign-form-wrapper #formredirect").textContent);
            let nameInput = document.querySelector('#fullname');
            let fullName = nameInput.value.trim();
            sessionStorage.setItem("city_username", fullName);
            var leadid = resp.responseJson.Message.split(" ").pop();
            var leadSource = requestData.source;
            let componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            giftcitysubmitNow(leadid, leadSource , mobilevalue, emailid, datevalue, educationvalue, Occupationvalue, genderValue, componentName, '');
            $('.campaign-form')[0].reset();
            $('.campaign-form').find('.error-txt').text('')
            $('.campaign-form').find('.error-txt').removeClass('d-block');
            $('.campaign-form').find('input').removeClass('error-active');
        } else {
            if (resp.responseJson.error) {
                apiError.textContent = resp.responseJson.error;
                apiError.style.display = 'block';
            } else {
                apiError.style.display = 'block';
            }
        }
    }).catch(function (err) {
        console.error(err);
    });
}
