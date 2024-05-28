document.addEventListener('DOMContentLoaded', function () {
    requestData();


});


export function callTokenizationApiIFLI() {
    let apiUrl = apiConfig.tokenbasedapi;
    // var data = "grant_type=client_credentials";
    var data = new FormData();
    data.append("siteidentifier", "api_sf_tokenization");
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var access_token = JSON.parse(this.responseText).access_token;
            getLeadCreationApi(access_token);
        }
    });

    xhr.open("POST", apiUrl);
    // xhr.setRequestHeader("Authorization", "Basic NzQ3MDJkZDU0NzY5NDlkOWFjM2ExYjhmNGYzNWFhNGY6WWpFNU1HUTVNVFl0TlRSak9DMDBPV1V5TFdJeVlqSXRObVpoWXpJMllqUTNNVGhs");
    // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

    xhr.send(data);
}

/* Token API Call End */

function requestData() {
    console.log("abhi")
    var nameInput = document.querySelector('.name-input');
    var fullName = nameInput.value.trim();
    var spaceIndex = fullName.indexOf(' ');
    var firstName = spaceIndex !== -1 ? fullName.slice(0, spaceIndex) : fullName;
    var lastName = spaceIndex !== -1 ? fullName.slice(spaceIndex + 1, fullName.length) : '';

    console.log('First Name:', firstName);
    console.log('Last Name:', lastName);
    return firstName, lastName

}

/* Lead Creation API Call */
function getLeadCreationApi(access_token) {


    var requestData = {
        "source": "Branch_SMS",
        "DOB": "",
        "emailid": "",
        "firstname": userrequest.firstName,
        "middlename": "",
        "lastname": userrequest.lastName,
        "mobileNumber": userrequest.mobilevalue,
        "income": "",
        "gender": userrequest.gendervalue,
        "AnnualSavingsRequiredforCRM": "",
        "applicationno": "",
        "benefitoptions": "",
        "city": "",
        "DeductionUnder80C": "",
        "DND": false,
        "isCustomerOnPortal": false,
        "IsHNI": false,
        "IsNRI": false,
        "leadForm": "Branch_SMS",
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
        "utm_campaign": "",
        "utm_content": "",
        "utm_medium": "",
        "VisitorID": "",
        "comments": "Branch Locator"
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
        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "none";

        }
        if (resp.statusCode == 200 && resp.responseJson.IsSuccess == true) {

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
