var customerDetailsRequest = {};
var createCaseRequest = {};
/* getcustomerdetails request Start */
export function generateGetCustomerDetailsRequest() {
    customerDetailsRequest = {};
    var inputFieldsWithDataAttributes = document.querySelectorAll('.fetch-details-form [data-key]');

    inputFieldsWithDataAttributes.forEach(function (input) {
        if (!input.classList.contains('dsp-none')) {
            if(input.tagName != 'BUTTON'){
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

    var allPolicyDetails = document.querySelectorAll('.getcallback-container .hidden-block .your-details-data .radio-button__input');
    var inputFields = document.querySelectorAll('.getcallback-container .email-wrapper .input_wrapper input');
    let activeTab = "";
    let inputValue = "";
    let getCallBackButton = document.querySelector('.getcallback-container .getcall-bookslot-wrapper .get-call-btn');

    inputFields.forEach(function(eachField){
        if(!eachField.classList.contains('dsp-none')){
            activeTab = eachField.getAttribute('data-key');
            inputValue = eachField.value;
        }
    })
    allPolicyDetails.forEach(function(eachPolicy){
        if(eachPolicy.checked){
            var parentPolicyDetailsCard = eachPolicy.closest('.your-details-data');
            if(activeTab == "policyNumber"){
                createCaseRequest.policyNumber = inputValue;
            }else{
                createCaseRequest.policyNumber = aes.decrypt(secretKey,(parentPolicyDetailsCard.querySelector('.policy-no-wrapper p')).dataset.userdata)
            }        
            if(activeTab == "mobileNumber"){
                createCaseRequest.mobile = inputValue;
            }else{
                createCaseRequest.mobile = (parentPolicyDetailsCard.querySelector('.policy-Mobile-wrapper p')).innerText
            }     
            if(activeTab == "emailId"){
                createCaseRequest.email = inputValue;
            }else{
                createCaseRequest.email = (parentPolicyDetailsCard.querySelector('.policy-email-wrapper p')).innerText
            }
            
        }
    })
    
    var comment = document.querySelector('.select-concern-catergory .dropdown-content .active') ? document.querySelector('.select-concern-catergory .dropdown-content .active').innerText.trim() : "";
    createCaseRequest.source = 'Website',
    createCaseRequest.channel = 'Website',
    createCaseRequest.comments = comment,
    createCaseRequest.email = createCaseRequest.email ? createCaseRequest.email : "",
    createCaseRequest.mobile = createCaseRequest.mobile ? createCaseRequest.mobile : "",
    createCaseRequest.policyNumber = createCaseRequest.policyNumber ? createCaseRequest.policyNumber : "";
    if(getCallBackButton && getCallBackButton.getAttribute('data-key') == 'getCallBack'){
        createCaseRequest.caseSubType = 'Call Back Connect',
        createCaseRequest.caseType = 'Call Back',
        createCaseRequest.category = 'Query'
    }else{
        createCaseRequest.caseSubType = 'Feedback',
        createCaseRequest.caseType = 'Feedback',
        createCaseRequest.category = 'Query'
    }
    

    return createCaseRequest;
      
}

export function updateCreateCaseRequest(createCaseRequest , bookCallData){
    var bookDate = bookCallData.target.closest(".popup-content").querySelector(".pick-date .datecal").value;
    var timeSlot = bookCallData.target.closest(".popup-content").querySelector(".book-slot .select").getAttribute("placeholder");
    
    createCaseRequest.comments = createCaseRequest.comments + " " + bookDate + " " + timeSlot;

    return createCaseRequest;
}