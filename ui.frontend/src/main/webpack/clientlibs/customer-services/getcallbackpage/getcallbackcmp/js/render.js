export function customerPolicyDetailsHtmlTemplate(getCustomerDetailsResponse) {

    var policyDetailsText = document.querySelector('.fetcheddata').innerHTML;
    policyDetailsText += document.querySelector('.getcallback-container .getcalltabs .cs-active').innerText.trim();
    var customerPolicyDetailsWrapper = document.querySelector('.getcallback-container .hidden-block');
    customerPolicyDetailsWrapper.querySelector('.your-details-container').innerHTML = "";

    var customerDetails = getCustomerDetailsResponse.clientDetailsResponse[0];
    var policyDetailsObj = getCustomerDetailsResponse.getPolicySummaryResponse;
    policyDetailsObj.forEach(function (policyDetail, index) {
        customerPolicyDetailsWrapper.querySelector('.your-details-container').innerHTML += renderPolicyDetailsCard(index, customerDetails, policyDetail);
        radiobuttonclick();
    });

}

/* render Center Pdf Card Start */
function renderPolicyDetailsCard(index, customerDetails, policyDetail) {

    var inputFields = document.querySelectorAll('.getcallback-container .email-wrapper .input_wrapper input');
    let activeTab = "";
    document.querySelector('.fetcheddata').innerHTML = "";

    let policyHolderName = customerDetails.firstName + " " + customerDetails.lastName;
    let mobileNumber = customerDetails.mobileNumber;
    let emailID = customerDetails.emailID;
    let policyNumber = policyDetail.policyNumber;
    let planName = policyDetail.productName;
    let maskedPolicyNum = ('*'.repeat(policyNumber.length - 2) ) + policyNumber.slice(-2);

    inputFields.forEach(function(eachField){
        if(!eachField.classList.contains('dsp-none')){
            activeTab = eachField.getAttribute('data-key');
        }
    })

    if(activeTab == "policyNumber"){
        document.querySelector('.fetcheddata').innerHTML += 'We fetched the details for the Policy Number <span class="fetchemailid">' + maskedPolicyNum + '</span>'
    }

    if(activeTab == "mobileNumber"){
        document.querySelector('.fetcheddata').innerHTML += 'We fetched the details for the Mobile Number <span class="fetchemailid">' + mobileNumber + '</span>'
    }

    if(activeTab == "emailId"){
        document.querySelector('.fetcheddata').innerHTML += 'We fetched the details for the Email Id <span class="fetchemailid">' + emailID + '</span>'
    }

    var policyDetailsCardHTML = '<div class="yourdetails-fetchborder-wrapper">'  +
    '           <div class="your-details-data">' +
    '               <label class="radio-button datacheckip">';

    /* make 1st policy details radio button active */
    if(index == 0){
        policyDetailsCardHTML += '<input type="radio" class="radio-button__input" id="choice1-1" checked name="choice1">'
    }else{
        policyDetailsCardHTML +=  '<input type="radio" class="radio-button__input" id="choice1-1" name="choice1">'
    }
    
    policyDetailsCardHTML += '<span class="radio-button__control"></span>'   +
    '               </label>'   +

    '               <div class="data-wrapper">';

    /* add policy number coloumn */
    if (activeTab != 'policyNumber') {
    policyDetailsCardHTML += '<div class="policy-no-wrapper">'   +
    '                       <label for="" class="policy-no-label"> Policy Number</label>'   +
    '                       <p class="policy-no-value" data-userdata ='+ aes.encrypt(secretKey,policyNumber) +' >'+ maskedPolicyNum +'</p>'   +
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

    /* add mobile number coloumn */
    if (activeTab != 'mobileNumber') {
        policyDetailsCardHTML += '<div class="policy-Mobile-wrapper policy-no-wrapper">'   +
        '                       <label for="" class="policy-no-label"> Mobile</label>'   +
        '                       <p class="policy-no-value">'+ mobileNumber +'</p>'   +
        '                   </div>'
    }
    
    /* add email id coloumn */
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

function radiobuttonclick(){
document.querySelectorAll(".your-details-container .radio-button__input").forEach(function (tab) {
    tab.addEventListener('click', function (event) {
        if(document.querySelector('.feedback-comment')!=null){
            //remove feedback comment
           document.querySelector('.feedback-comment').value = "";
        }
        if(document.querySelector('.getcallback-container .select-concern-catergory .selectedText')!=null){
            //remove feedback dropdown
              document.querySelector('.getcallback-container .select-concern-catergory .selectedText').innerHTML=document.querySelector('.getcallback-container .select-concern-catergory .selectedText').getAttribute("data-default")
            }
              //remove feedback  checkbox
        if( document.querySelector('#vehicle1')!=null){
            var remfeedbackcheck = document.querySelector('#vehicle1');
            remfeedbackcheck.checked = false;}
        

    })
})
}