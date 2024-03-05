// import { generateUnclaimAmountRequest } from './biz';


/* Token unclaim Amount API Call Start */
export function callTokenizationLoanAgainstPolicyApi() {
    
        let apiUrl = apiConfig.tokenizationGetCustomerDetails;
        var data = "grant_type=client_credentials";
        var xhr = new XMLHttpRequest();

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var token = JSON.parse(this.responseText).access_token;
                callLoanAgainstPolicyApi(token);
            }
        });

        xhr.open("POST", apiUrl);
        xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
        xhr.setRequestHeader("Authorization",  "Basic ZDlhNmMyMjcwNmE4NDlmM2IxZmNiZWM2YTE0MjgxMjU6TkRkbU56SXdPVGd0Wm1Rd1pDMDBabVZqTFRreE1XWXRNRFV5WkRrM1ptSTNNMlEw");
        
        xhr.send(data);
}

export function callLoanAgainstPolicyApi(access_token) {

    let formDetails = document.querySelector(".loan-policy-data-cont");
    let formWithLoginButton =document.querySelector(".loan-against-policy-cont");

    
    var requestData ={
            "dob": changeDobFormate(document.querySelector('.calender-input').value),
            "policyNumber": document.querySelector('.policynm').value,
            "policySummary": "Yes"
        }

    var requestJson = {
        "requestJson": requestData,
        "headerJson": {
            "Authorization": "Bearer " + access_token,
            "encryptedIsFalse": "true"
        }
    }

        let apiUrl = apiConfig.getCustomerDetails;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && resp.responseJson.statusCode == 200 && !resp.responseJson.errorMessage) {
                var response = resp.responseJson.getPolicySummaryResponse;
                console.log(response);

                document.querySelector(".mobileNumber").value =resp.responseJson.clientDetailsResponse[0].mobileNumber;
                document.getElementById("policyNumb").textContent = resp.responseJson.getPolicySummaryResponse[0].policyNumber;
                document.querySelectorAll(".policyHolderName").forEach(function(element) {
                    var clientDetails = resp.responseJson.clientDetailsResponse[0];
                    var fullName = clientDetails.firstName + " " + clientDetails.lastName;
                    element.textContent = fullName;
                });
                document.getElementById("policyStat").textContent = resp.responseJson.getPolicySummaryResponse[0].policyStatus;
                // document.getElementById("policyIssueDate").textContent = resp.responseJson.getPolicySummaryResponse[0].policyStatus;
                document.getElementById("policyTerm").textContent = resp.responseJson.getPolicySummaryResponse[0].policyTerm;
                document.getElementById("policyPaymentTerm").textContent = resp.responseJson.getPolicySummaryResponse[0].premiumTerm;
                document.getElementById("eligibleLoanAmt").textContent = resp.responseJson.getPolicySummaryResponse[0].premiumDueAmount;
                document.getElementById("requiredLoanAmt").textContent = resp.responseJson.getPolicySummaryResponse[0].premiumDueAmount;


                formDetails.style.display = "block";
                formWithLoginButton.style.display="none";
            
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


