import { rendercityDropdown } from "./render";
import { rendercards } from "./render";
import { initMap } from "./map-init"
import { smsresetForm } from "./branch-locator";
var branchlist;
/***Graphql Query to Fetch all the Nranch Details */
export function branchapi() {
  var requestBody = {
    query: `
        {
            branchLocatorList {
              items {
                _path
                state
                city
                lat
                lng
                branch_id
                branch_code
                branch_name
                branch_closing_time
                branch_opening_time
                address_first_line {
                  plaintext
                }
                address_second_line {
                  plaintext
                }
                pin
                work_timings
                primary_contact_no
                other_contact_no
              }
            }
          }
          
      `,
    variables: {}
  }

  callgraphqlAPI(requestBody).then(function (response) {
    branchlist = response;
    localStorage.setItem('branchlist', JSON.stringify(response))
    rendercityDropdown(response);
    rendercards(response);
    initMap(response);
  }).catch(function (e) {
    console.log(e)
  })
}

export function callTokenizationApiIFLI(userrequest) {

  let apiUrl = apiConfig.tokenbasedapi;
  var data = new FormData();
  data.append("siteidentifier", "api_sf_tokenization");
  var xhr = new XMLHttpRequest();

  xhr.addEventListener("readystatechange", function () {
    if (this.readyState === 4) {
      var access_token = JSON.parse(this.responseText).access_token;
      document.querySelector('.branch-locator .bl-sms-popup').style.display = 'none';
      getLeadCreationApi(access_token, userrequest);
    }
  });

  xhr.open("POST", apiUrl);
  xhr.send(data);
}
/* Lead Creation API Call */
function getLeadCreationApi(access_token, userrequest) {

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

  callPostAPI(apiUrl, requestJson).then(function (resp) {

    if (resp.statusCode == 200 && resp.responseJson.IsSuccess == true) {
      webSiteTokenApi(userrequest);
    } else {
      console.log("Error")
    }
  }).catch(function (err) {
    console.error(err);
  });
}

export function webSiteTokenApi(userrequest) {
  let apiUrl = apiConfig.tokenbasedapi;
  var data = new FormData();
  data.append("siteidentifier", "WebsiteToken");
  var xhr = new XMLHttpRequest();

  xhr.addEventListener("readystatechange", function () {
    if (this.readyState === 4) {
      var access_token = JSON.parse(this.responseText).access_token;
      communication(access_token, userrequest);
    }
  });

  xhr.open("POST", apiUrl);
  xhr.send(data);

}

function communication(access_token, userrequest) {
  var branchobj = {}
  document.querySelectorAll(".branchlocatorcard-map .card").forEach(function (params) {
    if (params.hasAttribute('style')) {
      if (params.getAttribute('style').includes('background-color: rgb(237, 244, 253); border: 1px solid rgb(25, 65, 122)')) {
        branchobj['name'] = params.querySelector(".card-title").innerHTML,
          branchobj['address'] = params.querySelector(".para").innerHTML,
          branchobj['contact_no'] = params.querySelector(".img-phone span p").innerHTML,
          branchobj['timing'] = params.querySelector(".time-days .time-dist").innerHTML
      }
    }
  })

  var communication = {
    "Generic_Comunication_Req": {
      "AppNo": "MOL4610739",
      "MobileNo": userrequest.mobilevalue,
      "ToEmailId": "",
      "FromEmailId": "",
      "EmailSubject": "",
      "Source": "Osource",
      "Templates": {
        "SMS_text": removeHTMLTags("Thank you for contacting us, please find the branch closest to you. Branch Name : " + branchobj.name + ", Branch Address :" + branchobj.address + ", Contact No :" + branchobj.contact_no + ", Timings :" + branchobj.timing + ", Whatsapp Bot: 022-62749898 IndiaFirst Life Toll Free No 18002098700, Customer Care email customer.first@indiafirstlife.com"),
        "WhatsApp_text": "",
        "EmailContent": ""
      }
    }
  }
  var requestJson = {
    "requestJson": { "data": aes.encrypt(secretKey, JSON.stringify(communication)) },
    "headerJson": {
      "Authorization": "Bearer " + access_token
    }
  }
  let apiUrl = apiConfig.genericCommunication;
  callPostAPI(apiUrl, requestJson).then(function (resp) {
    if (resp.statusCode == 200) {
      if (resp.statusCode == 200) {
        if (document.querySelector('.iflloader-section') != "") {
          document.querySelector('.iflloader-section').style.display = "none";
        }

        document.querySelector(".popup-thankyou-bl").style.display = "block"
        document.body.style.overflow = 'hidden';
        smsresetForm();

      } else {
        thankYouPopup.querySelectorAll("p")[thankYouPopup.querySelectorAll("p").length - 1].innerHTML = "Something went Wrong"
      }
    }
  })
}

const blpopupthank = document.querySelectorAll('.cross-img-popup-bl');
const thankYouPopupbl = document.querySelector('.popup-thankyou-bl');

// Hide the popup when clicking the close button
if (blpopupthank != null) {
  blpopupthank.forEach(function (blpopupthank) {
    blpopupthank.addEventListener('click', function () {
      thankYouPopupbl.style.display = "none";
      document.body.style.overflow = 'unset';
    });
  })
}
document.querySelector('.branch-locator .bl-sms-popup .bl-sms .mob-close-wrapper').addEventListener('click', function () {
  smspopupop.style.display = "none";
  document.body.style.overflow = 'unset';
});

// Hide the popup when clicking outside of it
window.addEventListener('click', function (event) {
  event.preventDefault
  // Check if the click target is neither the popup nor the close button

  if (event.target.closest('.popup-wrapper-bl') || event.target.closest('.popup-thankyou-bl')) {
    thankYouPopupbl.style.display = "none";
    document.body.style.overflow = 'unset';
  }
});


function removeHTMLTags(htmlString) {
  // Create a new DOMParser instance
  const parser = new DOMParser();
  // Parse the HTML string into a DOM document
  const doc = parser.parseFromString(htmlString, 'text/html');
  // Extract the text content from the parsed document
  const textContent = doc.body.textContent || "";
  return textContent.trim(); // Trim any leading or trailing whitespace
}