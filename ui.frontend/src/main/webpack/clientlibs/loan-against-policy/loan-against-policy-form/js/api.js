
import { lapSubmit, loginbuttonClick } from "../../../analytics/js/data-layer";
import { toWords, openThankyouPopup } from "./loan-against-policy-form";

/* Token API on click of login  */
export function callTokenizationLoanAgainstPolicyApi() {

    let apiUrl = apiConfig.tokenbasedapi;
    // var data = "grant_type=client_credentials";
    var data = new FormData();
    data.append("siteidentifier", "tokenizationGetCustomerDetails");
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var token = JSON.parse(this.responseText).access_token;
            callLoanAgainstPolicyApi(token);
        }
    });

    xhr.open("POST", apiUrl);
    // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    //xhr.setRequestHeader("Authorization", "Basic ZDlhNmMyMjcwNmE4NDlmM2IxZmNiZWM2YTE0MjgxMjU6TkRkbU56SXdPVGd0Wm1Rd1pDMDBabVZqTFRreE1XWXRNRFV5WkRrM1ptSTNNMlEw");

    xhr.send(data);
}

var userdata = null;
/**After Token is generation will fetch data  */
export function callLoanAgainstPolicyApi(access_token) {

    let formDetails = document.querySelector(".loan-policy-data-cont");
    let formWithLoginButton = document.querySelector(".loan-against-policy-cont");


    var requestData = {
        "dob": changeDobFormate(document.querySelector('.calender-input').value),
        "policyNumber": document.querySelector('.policynm').value,
        "policySummary": "Yes"
    }

    var requestJson = {
        "requestJson": { "data": dataAes.encrypt(JSON.stringify(requestData)) },
        "headerJson": {
            "Authorization": "Bearer " + access_token
            //"encryptedIsFalse": "true"
        }
    }

    let apiUrl = apiConfig.getCustomerDetails;

    callPostAPI(apiUrl, requestJson).then(function (resp) {

        var resp = JSON.parse(dataAes.decrypt(resp.responseJson.data))
        if (resp.statusCode == 200 && !resp.errorMessage) {
            document.querySelector(".loan-against-policy-form-cont .getpolicydetails-error").innerHTML = "";
            if (document.querySelector('.iflloader-section') != "") {
                document.querySelector('.iflloader-section').style.display = "none";

            }
            if (resp.hasOwnProperty("clientDetailsResponse")) {
                if (resp.clientDetailsResponse.length > 0) {
                    loginbuttonClick(resp.getPolicySummaryResponse[0].policyNumber,document.querySelector("#cal-inp").value,resp.clientDetailsResponse[0].mobileNumber,resp.clientDetailsResponse[0].clientType,"",window.location.href.split("/").pop().split(".")[0].split("#")[0]);
                    //var response = resp.responseJson.getPolicySummaryResponse;
                    // userdata=response;
                    userdata = resp;

                    document.querySelector(".lapEmailID").textContent = resp.clientDetailsResponse[0].emailID;
                    document.querySelector(".mobileNumber").textContent = resp.clientDetailsResponse[0].mobileNumber;
                    document.getElementById("policyNumb").textContent = resp.getPolicySummaryResponse[0].policyNumber;
                    document.querySelectorAll(".policyHolderName").forEach(function (element) {
                        var clientDetails = resp.clientDetailsResponse[0];
                        var fullName = clientDetails.firstName + " " + clientDetails.lastName;
                        element.textContent = fullName;
                    });
                    // document.getElementById("policyStat").textContent = resp.getPolicySummaryResponse[0].policyStatus;
                    // document.getElementById("policyIssueDate").textContent = resp.getPolicySummaryResponse[0].riskCommencementDate;
                    // document.getElementById("policyTerm").textContent = resp.getPolicySummaryResponse[0].policyTerm+"Yrs";
                    // document.getElementById("policyPaymentTerm").textContent = resp.getPolicySummaryResponse[0].premiumTerm+"Yrs";
                    const eligibleLoanAmt = document.getElementById("eligibleLoanAmt");
                    eligibleLoanAmt.textContent = resp.getPolicySummaryResponse[0].premiumDueAmount;
                    
                    // document.querySelector(".placelap").textContent= resp.clientDetailsResponse[0].city;

                    // document.getElementById("requiredLoanAmt").value = resp.getPolicySummaryResponse[0].premiumDueAmount;
                    document.querySelector(".loan-against-policy-data .currentdatelap").textContent=formatteddate();

                    formDetails.style.display = "block";
                    formWithLoginButton.style.display = "none";
                } else {
                    document.querySelector(".loan-against-policy-form-cont .getpolicydetails-error").innerHTML = resp.message;
                }
                
            } else {
                document.querySelector(".loan-against-policy-form-cont .getpolicydetails-error").innerHTML = resp.message;
            }

            //resolve(response);
        } else {
            // reject(resp.responseJson.errorMessage);
        }
    }).catch(function (err) {
        console.error(err);
    });

}

function changeDobFormate(dob) {
    var dateComponents = dob.split('/');

    var day = dateComponents[0];
    var month = dateComponents[1];
    var year = dateComponents[2];

    if (month.length === 1) {
        month = '0' + month;
    }

    if (day.length === 1) {
        day = '0' + day;
    }

    var formattedDate = year + month + day;

    return formattedDate;
}

/**After  OTP verify*/
export function websiteotp(requestobj) {
    let apiUrl = apiConfig.tokenbasedapi;
    // var data = "grant_type=client_credentials&client_id=ff82fdc39d4a4a36a31683ab5f60aedf&client_secret=YWIyOWE3YjMtZGFjYS00MmM3LWIyM2MtYjA5NmVmZmZhZjhl";
    var data = new FormData();
    data.append("siteidentifier", "WebsiteToken");
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var access_token = JSON.parse(this.responseText).access_token;
            omnidocs(access_token,requestobj);
        }
    });

    xhr.open("POST", apiUrl);
    //xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    //xhr.setRequestHeader("Authorization", "Basic ZmY4MmZkYzM5ZDRhNGEzNmEzMTY4M2FiNWY2MGFlZGY6WVdJeU9XRTNZak10WkdGallTMDBNbU0zTFdJeU0yTXRZakE1Tm1WbVptWmhaamhs");

    xhr.send(data);
}

/**Generate and upload PDF For loan against*/
export function omnidocs(access_token,requestobj) {

    let details = userdata;
    var requestobj = {
        "policyNumber": document.querySelector(".loan-policy-data-form #policyNumb").innerHTML,
        "date": formatteddate(),
        "username":  document.querySelector(".loan-policy-data-form .policyHolderName").innerHTML,
        "mobileNumber":  document.querySelector(".loan-policy-data-form .mobileNumber").innerHTML,
        "emailID": document.querySelector(".loan-policy-data-form .lapEmailID").innerHTML,
        "TRUE": "true",
        "premiumDueAmount": document.querySelector(".loan-policy-data-form #requiredLoanAmt").value,
        "premiumDueAmountWords": toWords(Number(document.querySelector(".loan-policy-data-form #requiredLoanAmt").value.replaceAll(",",""))),
        "Verified by OTP (Default Text)": "Verified OTP",
        "pincode": document.querySelector(".loan-policy-data-form #placelap").value
    }
    var requestJson = {
        "requestJson": { "data": aes.encrypt(secretKey, JSON.stringify(requestobj)) },
        "headerJson": {
            "Authorization": "Bearer " + access_token
        }
    }
    let apiUrl = apiConfig.loanpdf;
    callPostAPI(apiUrl, requestJson).then(function (resp) {

        var response = JSON.parse(aes.decrypt(secretKey, resp.responseJson.response));
        response = JSON.parse(response.Message);
        if (response.hasOwnProperty("Omni_Response")) {

            if (response.Omni_Response = "Document(s) uploaded successfully.") {
                callTokenizationCreateCaseApi();
            } else {
                var errorsrep = JSON.parse(response.Message);
                document.querySelector(".surrender-otp-popup .verify-otp-error").innerHTML = errorsrep.Doc_Status;
            }
        } else {
            document.querySelector(".surrender-otp-popup .verify-otp-error").innerHTML = response.error;
        }
    })

}

/* Token createcase API Call Start */
export function callTokenizationCreateCaseApi() {
    let apiUrl = apiConfig.tokenbasedapi;
    //var data = "grant_type=client_credentials";
    var data = new FormData();
    data.append("siteidentifier", "api_sf_tokenization");
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var access_token = JSON.parse(this.responseText).access_token;
            callCreateCaseApi(access_token);
        }
    });

    xhr.open("POST", apiUrl);
    xhr.send(data);
}

/* createcase API Call */
function callCreateCaseApi(access_token) {

    var requestData = {
        "source": "Website",
        "channel": "Persistency Campaign",
        "comments": "Loan against Policy",
        "email": document.querySelector(".loan-policy-data-form .lapEmailID").innerHTML,
        "mobile": document.querySelector(".loan-policy-data-form .mobileNumber").innerHTML,
        "policyNumber": document.querySelector(".loan-policy-data-form #policyNumb").innerHTML,
        "caseSubType": "Policy Loans",
        "caseType": "Policy Servicing",
        "category": "Request"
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

        if (resp.statusCode == 200 && resp.responseJson.hasOwnProperty('success')) {
            openThankyouPopup();

            /* clear inputs Book a time Popup */
            /* clearBookTimePopupValues();  */

            if (document.querySelector(".surrender-otp-popup .verify-otp-error").style.display == 'block') {
                document.querySelector(".surrender-otp-popup .verify-otp-error").style.display = 'none';
            }
            let thankYouPopup = document.getElementById("popupreg");
            thankYouPopup.querySelectorAll("p")[thankYouPopup.querySelectorAll("p").length - 1].innerHTML = document.querySelector(".loan-policy-data #userthankmsg").value;
            thankYouPopup.querySelectorAll("p")[thankYouPopup.querySelectorAll("p").length - 1].innerHTML.replaceAll("<<caseid>>",resp.responseJson.caseNumber)
        } else {
            if (resp.responseJson.error) {
                openThankyouPopup();
                // document.querySelector("#popupreg .regist-text h5").innerHTML ="";
                document.querySelectorAll("#popupreg .regist-text p").forEach(function (inputtext) {
                    inputtext.innerHTML = "";
                })
                document.querySelector("#popupreg .regist-text p").innerHTML = resp.responseJson.error;
                // document.querySelector(".surrender-otp-popup .verify-otp-error").textContent = resp.responseJson.error;
                //document.querySelector(".surrender-otp-popup .verify-otp-error").style.display = 'block';
            } else {
                //document.querySelector(".surrender-otp-popup .verify-otp-error").style.display = 'block';
            }
        }
    }).catch(function (err) {
        console.error(err);
    });
}

export function callValidateOtpApi() {
    return new Promise(function (resolve, reject) {
        var requestData = toGenerateValidateOtpRequest();
        callOtpTokenApi().then(function (otp_access_token) {
            var requestJson = {
                "requestJson": requestData,
                "headerJson": {
                    "Authorization": "Bearer " + otp_access_token
                }
            };

            let apiUrl = apiConfig.validateOtpApi;
            let apiError = document.querySelector('.otp-validation .api-error');

            callPostAPI(apiUrl, requestJson)
                .then(function (resp) {
                    if (resp.statusCode == 200 && resp.responseJson.ESBOTP.ResponseStatus == 'OTP Validated Successfully') {
                        resolve(resp); /* Resolve the promise here */
                    } else {
                        apiError.textContent = resp.responseJson.ESBOTP.ResponseStatus;
                        apiError.style.display = 'block';
                        reject(resp.responseJson.ESBOTP.ResponseStatus); /* Reject the promise here */
                    }
                })
                .catch(function (err) {
                    console.error(err);
                    reject(err); /*  Reject the promise in case of an error */
                });
        }).catch(function (error) {
            console.error('Error:', error.message);
        });
    });
}
export function toGenerateValidateOtpRequest() {
    let otpValue = '';
    var MobileNo = document.querySelector('.loan-policy-data-form [data-key=MobileNo]').textContent;
    document.querySelectorAll('.otp-input-wrapper input').forEach(function (eachDigitInput) {
        otpValue += eachDigitInput.value;
    });

    var validateOtpRequest = {
        "ESBOTP": {
            "validateOTP": {
                "MobileNo": MobileNo ? MobileNo : "",
                "Email": "",
                "OTPGenStatus": "val",
                "IP": "ESB",
                "OTP": otpValue ? otpValue : "",
                "TypeOfEvent": "mobile_verif"
            }
        }
    }

    return validateOtpRequest;
}

function callOtpTokenApi() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.tokenbasedapi;
        //var data = "grant_type=client_credentials";
        var data = new FormData();
        data.append("siteidentifier", "api_darapi_tokengenerate");
        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                if (this.status >= 200 && this.status < 300) {
                    resolve(JSON.parse(this.responseText).access_token);
                } else {
                    reject(new Error('Failed to call OTP Token API')); // Reject the promise with an error
                }
            }
        });

        xhr.open("POST", apiUrl);
        // xhr.setRequestHeader("Authorization", "Basic MGM2ZGZlN2UwNjBiNDcxNWFkYzQxZjYyNGJiOWNjODE6WmpabU5UTTJaVFF0TXpNMU55MDBZelEzTFRnelpqUXRPR1l5TnprelltTmhZbVJt");
        // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        xhr.send(data);
    });
}

function formatteddate(){
    var currentDate = new Date();

// Extract day, month, and year
    var day = currentDate.getDate();
    var month = currentDate.getMonth() + 1; // Month starts from 0, so add 1
    var year = currentDate.getFullYear();

    // Format day and month to have leading zeros if needed
    day = (day < 10) ? '0' + day : day;
    month = (month < 10) ? '0' + month : month;

    // Create formatted date string
    var formattedDate = day + '/' + month + '/' + year;
    return formattedDate;
}

/**Get Policy Detail Token for User Screen */
export function callTokenizationpolicyDetails() {

    let apiUrl = apiConfig.tokenbasedapi;
    // var data = "grant_type=client_credentials";
    var data = new FormData();
    data.append("siteidentifier", "tokenizationGetPolicyDetails");
    var xhr = new XMLHttpRequest();

    xhr.addEventListener("readystatechange", function () {
        if (this.readyState === 4) {
            var token = JSON.parse(this.responseText).access_token;
            callPolicyApi(token);
        }
    });

    xhr.open("POST", apiUrl);
    xhr.send(data);
}
/**Get Policy Detail Fetch data for User Screen */
export function callPolicyApi(access_token) {
   
    // Get the current URL of the page
    const currentUrl = window.location.href;
    const searchParams = new URLSearchParams(new URL(currentUrl).search.replace(/\+/g, '$' + "+".charCodeAt() + '$'));
    let resultValue = searchParams.get('policy');
    if (resultValue) {
        resultValue = resultValue.replace(/\$43\$/g, '+'); // Replace '$43$' back to '+'
    }
    resultValue = dataAes.decrypt(resultValue);
    var requestData = {
        "applicationNumber":"",
        "policyNumber": resultValue,
        "clientDetails": "yes"
    }
    
    var requestJson = {
        "requestJson": { "data": dataAes.encrypt(JSON.stringify(requestData)) },
        "headerJson": {
            "Authorization": "Bearer " + access_token
        }
    }

    let apiUrl = apiConfig.getPolicyDetailsNDP;

    callPostAPI(apiUrl, requestJson).then(function (resp) {

        var resp = JSON.parse(dataAes.decrypt(resp.responseJson.data))
        if (resp.statusCode == 200 && !resp.errorMessage) {
            document.querySelector(".loan-against-policy-form-cont .getpolicydetails-error").innerHTML = "";
            document.querySelector(".loan-policy-data-cont .getpolicyDetails").innerHTML = "";
            if (document.querySelector('.iflloader-section') != "") {
                document.querySelector('.iflloader-section').style.display = "none";
            }
            if (resp.hasOwnProperty("clientDetailsResponse")) {
                if (resp.clientDetailsResponse.length > 0) {
                    userdata = resp;

                    document.querySelector(".loan-policy-data .lapEmailID").textContent = resp.clientDetailsResponse[0].emailID;
                    document.querySelector(".loan-policy-data .mobileNumber").textContent = resp.clientDetailsResponse[0].mobileNumber;
                    document.querySelector(".loan-policy-data #policyNumb").textContent = resp.getPolicyDetailsResponse.policyDetails[0].policyNumber;
                    document.querySelectorAll(".loan-policy-data .policyHolderName").forEach(function (element) {
                        var clientDetails = resp.clientDetailsResponse[0];
                        var fullName = clientDetails.firstName + " " + clientDetails.lastName;
                        element.textContent = fullName;
                    });
                   
                    const eligibleLoanAmt = document.querySelector(".loan-policy-data #eligibleLoanAmt");
                    eligibleLoanAmt.textContent = resp.getPolicyDetailsResponse.policyDetails[0].premiumDueAmount;
                    document.querySelector(".loan-policy-data #requiredLoanAmt").setAttribute("readonly",true)
                    document.querySelector(".loan-against-policy-data .currentdatelap").textContent = formatteddate();
                    webSiteTokenApi();
                } else {
                    document.querySelector(".loan-against-policy-form-cont .getpolicydetails-error").innerHTML = resp.message;
                    document.querySelector(".loan-policy-data-cont .getpolicyDetails").innerHTML = resp.message;
                }
                
            } else {
                document.querySelector(".loan-against-policy-form-cont .getpolicydetails-error").innerHTML = resp.message;
                document.querySelector(".loan-policy-data-cont .getpolicyDetails").innerHTML = resp.message;
            }
        }
    }).catch(function (err) {
        console.error(err);
    });

}

/**Website Token */
export function webSiteTokenApi() {
    let apiUrl = apiConfig.tokenbasedapi;
    var data = new FormData();
    data.append("siteidentifier", "WebsiteToken");
    var xhr = new XMLHttpRequest();
  
    xhr.addEventListener("readystatechange", function () {
      if (this.readyState === 4) {
          var access_token = JSON.parse(this.responseText).access_token;
        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";
        }
        saveAmtDatabase(access_token);
      }
    });
  
    xhr.open("POST", apiUrl);
    xhr.send(data);
  
}

/**Save Required Amount In Database */
function saveAmtDatabase(access_token) { 

    let loandata = {}

    const currentUrl = window.location.href;
    const searchParams = new URLSearchParams(new URL(currentUrl).search.replace("+",'$'+"+".charCodeAt()+'$'));
    const resultValue = searchParams.get('policy');
    if (resultValue != null) {
        loandata = {
            "loanAgainstPolicyReq": {
                "policyNumber": document.getElementById("policyNumb").textContent,
                "policyHolder": "",
                "policyTerm": "",
                "policyStatus": "",
                "policyPaymentTerm": "",
                "policyIssueDate": "",
                "eligibleLoanAmount": "",
                "requiredLoanAmount": "",
                "flag": "",
                "operation": "retrieve"
            }
        }
    } else {
        loandata = {
            "loanAgainstPolicyReq": {
                "policyNumber": document.getElementById("policyNumb").textContent,
                "policyHolder": "",
                "policyTerm": "",
                "policyStatus": "",
                "policyPaymentTerm": "",
                "policyIssueDate": "",
                "eligibleLoanAmount": document.querySelector(".loan-against-policy-data #eligibleLoanAmt").textContent,
                "requiredLoanAmount":document.querySelector(".loan-against-policy-data #requiredLoanAmt").value,
                "flag": "",
                "operation": "save"
            }
        }
    }
      
    
    var requestJson = {
        "requestJson": { "data": aes.encrypt(secretKey, JSON.stringify(loandata)) },
        "headerJson": {
          "Authorization": "Bearer " + access_token
        }
    }
    let apiUrl = apiConfig.loanAgianstPolicy;
    callPostAPI(apiUrl, requestJson).then(function (resp) { 
      
        if (resp.statusCode == 200) { 
            var resp = JSON.parse(aes.decrypt(secretKey,resp.responseJson.response));
            if (resultValue == null) {
            
                communication(access_token)
            } else { 
                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }
                    document.querySelector(".loan-policy-data-form #requiredLoanAmt").value = resp.requiredLoanAmount;
            }
            
        }
    })
}

function communication(access_token) { 

    var communication = {
        "Generic_Comunication_Req": {
            "AppNo": "MOL4610739",
            "MobileNo": document.querySelector('.loan-policy-data-form [data-key=MobileNo]').textContent,
            "ToEmailId": document.querySelector('.loan-policy-data-form .lapEmailID').textContent,
            "FromEmailId": "no-reply@indiafirstlife.com",
            "EmailSubject": "Loan Against Policy",
            "Source": "Osource",
            "Templates": {  
                "SMS_text": "Dear "+document.querySelector('.loan-policy-data-form .policyHolderName').textContent+",As per our telephonic conversation we have fill the Loan application form. Kindly review the details and submit your request by clicking on the this link "+window.location.href+"?policy="+dataAes.encrypt(document.getElementById("policyNumb").textContent)+". Thank you for safeguarding your family future. For any query you can call us on 1800 209 8700 or email us on customer.first@indiafirstlife.com.",
                "WhatsApp_text":"",
                "EmailContent":  "Dear "+document.querySelector('.loan-policy-data-form .policyHolderName').textContent+",As per our telephonic conversation we have fill the Loan application form. Kindly review the details and submit your request by clicking on the this link "+window.location.href+"?policy="+dataAes.encrypt(document.getElementById("policyNumb").textContent)+" Thank you for safeguarding your family future. For any query you can call us on 1800 209 8700 or email us on customer.first@indiafirstlife.com."         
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
                lapSubmit(document.getElementById("policyNumb").innerText.trim(),document.querySelector('.loan-policy-data-form .lapEmailID').innerText.trim(),document.querySelector('.loan-policy-data-form [data-key=MobileNo]').innerText.trim(),document.querySelector(".loan-against-policy-data #eligibleLoanAmt").innerText.trim(),document.querySelector(".loan-against-policy-data #requiredLoanAmt").value,window.location.href.split("/").pop().split(".")[0].split("#")[0]);
                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }
                document.querySelector("#requiredLoanAmt").parentElement.nextElementSibling.innerHTML = ""
                document.querySelector("#requiredLoanAmt").parentElement.classList.remove("error-active");
                let thankYouPopup = document.getElementById("popupreg");
                thankYouPopup.style.display = "flex";
                document.body.style.overflow = "hidden";
                thankYouPopup.querySelectorAll("p")[thankYouPopup.querySelectorAll("p").length - 1].innerHTML = document.querySelector(".loan-policy-data #agentthankmsg").value;
            } else { 
                thankYouPopup.querySelectorAll("p")[thankYouPopup.querySelectorAll("p").length - 1].innerHTML ="Something went Wrong"
            }
        }
    })
}