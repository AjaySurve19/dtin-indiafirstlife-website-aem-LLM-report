import {renderClaimDetails}  from './render.js'

// document.addEventListener('DOMContentLoaded', function () {
//     if (sessionStorage.hasOwnProperty("trackclaim")) {
//         trackdarapitoken();
//     }
// })

export function trackdarapitoken() {

    var data = "grant_type=client_credentials";

    var xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            trackclaim(this.responseText)
        }
    });

    xhr.open("POST", "https://uatgcpapi.indiafirstlife.com/api_darapi_tokengenerate/oauth/token/");
    xhr.setRequestHeader("Authorization", "Basic MGM2ZGZlN2UwNjBiNDcxNWFkYzQxZjYyNGJiOWNjODE6WmpabU5UTTJaVFF0TXpNMU55MDBZelEzTFRnelpqUXRPR1l5TnprelltTmhZbVJt");
    xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    //xhr.setRequestHeader("Cookie", "incap_ses_49_2901796=/U3USieEIQVkKozNdxWuAP92dGUAAAAA1OjtHckQMwYqvaMCY4uiLg==; incap_ses_50_2901796=j21GZhtX50KnX9dSAqOxALLidmUAAAAA3hY8Q9iKX+g+4KqXXVxqDg==; visid_incap_2901796=2NKMY3ylQCKfepzvS5XXJEFpbWUAAAAAQUIPAAAAAACGxx/FQthPrq7vBAIGnss0");

    xhr.send(data);
}

function trackclaim(response) {

    var response = JSON.parse(response);
    var access_token = response.access_token;
    let data = sessionStorage.getItem("trackclaim");
    // let data = JSON.stringify({
    //     "claimType": "PMJJBY",
    //     "masterPolicyNumber": "",
    //     "registerDataType": "account number",
    //     "registerDataValue": "34438100000685",
    //     "dob": ""
    // });
  
    var xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            console.log(this.responseText);
            var resp = JSON.parse(this.responseText)
            if (resp.hasOwnProperty("getTrackClaimData")) {
                if (resp.getTrackClaimData.length > 0) {
                    sessionStorage.setItem("trackdetails", this.responseText);
                    window.location.href = document.querySelector(".claim-banner-form #trackButton").getAttribute("data-journey-page") + ".html";
                }
            } else { 
                document.querySelector(".claim-banner-form__main-container .apierror").innerHTML = resp.errorStatus;
            }
            //renderClaimDetails(this.responseText);
        }
    });

    xhr.open("POST", "https://uatgcpapi.indiafirstlife.com/api_track_claim_status_token/");
    xhr.setRequestHeader("Authorization", "Bearer "+access_token);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(data);
}