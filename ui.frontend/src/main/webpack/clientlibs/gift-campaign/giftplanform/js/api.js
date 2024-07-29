import { giftcitycampaignsubmitNow } from "../../../analytics/js/data-layer";
import { replaceDomain } from "../../../common/common-style/js/replace-domain";
import { formreset } from "./giftplanform";



export function callTokenizationApiIFLI(autherizedMesg) {
    let apiUrl = apiConfig.tokenbasedapi;
    // var data = "grant_type=client_credentials";
    var data = new FormData();
    data.append("siteidentifier", "api_sf_tokenization");
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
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

    let nameInput = document.querySelector('.name-input');
    let fullName = nameInput.value.trim();
    let spaceIndex = fullName.indexOf(' ');
    let firstName = spaceIndex !== -1 ? fullName.slice(0, spaceIndex) : fullName;
    let lastName = spaceIndex !== -1 ? fullName.slice(spaceIndex + 1, fullName.length) : '';

    let mobilevalue = document.querySelector('.mobnumber').value.trim()

    let datevalue = document.querySelector('.dateinput').value.trim()

    let emailid = document.querySelector('.email-input').value.trim()

    let countcode =document.querySelector('.cout-code .selectedText').textContent.trim()

    let incomevalue = document.querySelector('.income-education-container .selectedText').textContent.trim();
    if (incomevalue === "Select") {
        incomevalue = null;
    }
    //to get education value 
    let educationvalue = document.querySelector('.investform .education-wrapper .selectedText').textContent.trim();
    if (educationvalue === "Select") {
        educationvalue = null;
    }

    let Occupationvalue = document.querySelector('.investform .occupation-cont .selectedText').textContent.trim();
    if (Occupationvalue === "Select") {
        Occupationvalue = null;
    }



    // gender value
    var genderDivs = document.querySelectorAll('.gender-container div');

    var genderValue = null;
    genderDivs.forEach(function (div) {
        if (div.classList.contains('active')) {
            genderValue = div.textContent.trim();
        }
    });

    var currentUrl = window.location.href;
    var searchParams = new URLSearchParams(new URL(currentUrl).search);

    console.log(educationvalue, Occupationvalue ,autherizedMesg);
  
    var requestData = {
        "source": searchParams.get("lead_source")!=null ? searchParams.get("lead_source") :"Gift_city",
        "DOB": datevalue,
        "emailid": emailid,
        "firstname": firstName,
        "middlename": "",
        "lastname": lastName,
        "mobileNumber": countcode + mobilevalue,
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
        "leadForm":searchParams.get("lead_source")!=null ? searchParams.get("lead_source") :"Gift_city",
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
        "utm_campaign":searchParams.get("utm_campaign")!=null ? searchParams.get("utm_campaign") :"" ,
        "utm_content": searchParams.get("utm_content")!=null ? searchParams.get("utm_content") :"",
        "utm_medium": searchParams.get("utm_medium")!=null ? searchParams.get("utm_medium") :"",
        "VisitorID": "",
        "comments": `${"Education:-"+educationvalue},${"Income:-"+incomevalue}, ${"Occupation:-"+Occupationvalue}, ${autherizedMesg}`,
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
            window.location.href = replaceDomain(document.querySelector(".investinform #formredirect").textContent);
            let nameInput = document.querySelector('.name-input');
            let fullName = nameInput.value.trim();
            sessionStorage.setItem("city_username", fullName);
            var leadid = resp.responseJson.Message.split(" ");
            var leadSource = requestData.source;
            giftcitycampaignsubmitNow(leadid[leadid.length-1], leadSource ,requestData.mobileNumber,requestData.emailid,requestData.DOB,incomevalue,educationvalue,Occupationvalue,requestData.gender,'gift city campaign lead form','')
            formreset();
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
