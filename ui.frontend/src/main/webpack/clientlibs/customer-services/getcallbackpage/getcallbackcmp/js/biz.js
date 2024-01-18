var customerDetailsRequest = {};
var createCaseRequest = {};
/* getcustomerdetails request Start */
export function generateGetCustomerDetailsRequest() {
    var inputFieldsWithDataAttributes = document.querySelectorAll('.fetch-details-form [data-key]');

    inputFieldsWithDataAttributes.forEach(function (input) {
        if (!input.classList.contains('dsp-none')) {
            var dataKey = input.getAttribute('data-key');
            if (input.value || input.innerText) {
                if (dataKey == 'dob') {
                    var formattedDob = changeDobFormate(input.value);
                    customerDetailsRequest[dataKey] = formattedDob;
                } else {
                    var inputValue = input.value ? input.value : input.innerText;
                    customerDetailsRequest[dataKey] = inputValue;
                }
            }
        }

    });

    customerDetailsRequest.policySummary = "yes"

    return customerDetailsRequest;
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

/* createcase request Start */

export function generateCreateCaseRequest(){
    
    createCaseRequest.source = 'Portal',
    createCaseRequest.channel = 'Customer Portal',
    createCaseRequest.comments = 'Need to update the email id',
    createCaseRequest.email = 'akshay.gavkar@teknopoint.in',
    createCaseRequest.mobile = '9619829368',
    createCaseRequest.policyNumber = '10161776',
    createCaseRequest.caseSubType = 'Policy Loan repayment',
    createCaseRequest.caseType = 'Policy Servicing',
    createCaseRequest.category = 'Internal Process'

    return createCaseRequest;
      
}