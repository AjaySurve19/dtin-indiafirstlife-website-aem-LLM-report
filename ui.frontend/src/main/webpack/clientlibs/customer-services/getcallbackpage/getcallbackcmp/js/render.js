export function customerPolicyDetailsHtmlTemplate(getCustomerDetailsResponse) {

    var policyDetailsText = document.querySelector('.fetcheddata').innerHTML;
    policyDetailsText += document.querySelector('.getcallback-container .getcalltabs .cs-active').innerText.trim();
    var customerPolicyDetailsWrapper = document.querySelector('.getcallback-container .hidden-block');
    customerPolicyDetailsWrapper.querySelector('.your-details-container').innerHTML = "";

    var customerDetails = getCustomerDetailsResponse.clientDetailsResponse[0];
    var policyDetailsObj = getCustomerDetailsResponse.getPolicySummaryResponse;
    policyDetailsObj.forEach(function (policyDetail) {
        customerPolicyDetailsWrapper.querySelector('.your-details-container').innerHTML += renderPolicyDetailsCard(customerDetails, policyDetail);
    });

}

/* render Center Pdf Card Start */
function renderPolicyDetailsCard(customerDetails, policyDetail) {

    var inputFields = document.querySelectorAll('.getcallback-container .input_wrapper input');
    let activeTab = "";
    document.querySelector('.fetcheddata').innerHTML = "";

    //var activeTab = document.querySelector('.getcallback-container .getcalltabs .cs-active').getAttribute('data-key');
    let policyHolderName = customerDetails.firstName + " " + customerDetails.lastName;
    let mobileNumber = customerDetails.mobileNumber;
    let emailID = customerDetails.emailID;
    let policyNumber = policyDetail.policyNumber;
    let planName = policyDetail.productName;

    inputFields.forEach(function(eachField){
        if(!eachField.classList.contains('dsp-none')){
            activeTab = eachField.getAttribute('data-key');
        }
    })

    if(activeTab == "policyNumber"){
        document.querySelector('.fetcheddata').innerHTML += 'We fetched the details for the Policy Number <span class="fetchemailid">' + policyNumber + '</span>'
    }

    if(activeTab == "mobileNumber"){
        document.querySelector('.fetcheddata').innerHTML += 'We fetched the details for the Mobile Number <span class="fetchemailid">' + mobileNumber + '</span>'
    }

    if(activeTab == "emailId"){
        document.querySelector('.fetcheddata').innerHTML += 'We fetched the details for the Email Id <span class="fetchemailid">' + mobileNumber + '</span>'
    }

    var policyDetailsCardHTML = '<div class="yourdetails-fetchborder-wrapper">'  +
    '           <div class="your-details-data">' +
    '               <label class="radio-button datacheckip">'   +
    '               <input type="radio" class="radio-button__input" id="choice1-1" name="choice1">'   +
    '               <span class="radio-button__control"></span>'   +
    '               </label>'   +

    '               <div class="data-wrapper">';
    if (activeTab != 'policyNumber') {
    policyDetailsCardHTML += '<div class="policy-no-wrapper">'   +
    '                       <label for="" class="policy-no-label"> Policy Number</label>'   +
    '                       <p class="policy-no-value">'+ policyNumber +'</p>'   +
    '                   </div>'
    }

    policyDetailsCardHTML += 
    '                   <div class="policy-planname-wrapper policy-no-wrapper">'   +
    '                       <label for="" class="policy-no-label"> Plan Name</label>'   +
    '                       <p class="policy-no-value">'+ planName +'</p>'   +
    '                   </div>'   +
    '                   <div class="policy-holder-wrapper policy-no-wrapper">'   +
    '                       <label for="" class="policy-no-label"> Policy Holder</label>'   +
    '                       <p class="policy-no-value">'+ policyHolderName +'</p>'   +
    '                   </div>';

    if (activeTab != 'mobileNumber') {
        policyDetailsCardHTML += '<div class="policy-Mobile-wrapper policy-no-wrapper">'   +
        '                       <label for="" class="policy-no-label"> Mobile</label>'   +
        '                       <p class="policy-no-value">'+ mobileNumber +'</p>'   +
        '                   </div>'
    }
    

    if (activeTab != 'emailId') {
        policyDetailsCardHTML += '<div class="policy-email-wrapper policy-no-wrapper">'   +
        '                       <label for="" class="policy-no-label"> Email Id</label>'   +
        '                       <p class="policy-no-value">'+ emailID +'</p>'   +
        '                   </div>'
    }

    policyDetailsCardHTML += '</div>'   +
    '       </div>'   +
    '   <div class="fetchdataborder"></div>' +
    '</div>';

    return policyDetailsCardHTML;
}
/* render Center Pdf Card End */