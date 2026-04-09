import { inputfieldInteraction , getacallbackctaClick , bookaCall } from '../../../../analytics/js/data-layer';

//Get Call Back Form Analytics Start

try{
    var getCallBackFormInput = document.querySelectorAll('.name-mobile-wrapper .addname-value');
    getCallBackFormInput.forEach(function(element){
        element.addEventListener('focusout', function(e){
            if(e.target.value != ''){
                var fieldName = e.currentTarget.closest(".name-wrapper").querySelector("label[for='" + e.target.id + "']").innerText.trim();
                var componentName = "get a call back form";
                var productId='';
                inputfieldInteraction(fieldName,componentName,productId);
            }
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Get Call Back Form Analytics End

//Get Call Back Form Gender Dropdown Analytics Start

try{
    var getCallBackGenderDrop = document.querySelectorAll('.getcallback-tab-section .email-gender-wrapper .dropdown_container .dropdown-content li');
    getCallBackGenderDrop.forEach(function(element){
        element.addEventListener('click', function(e){
            var fieldName = e.currentTarget.closest(".mobileno-wrapper").querySelector(".fullname-label").innerText.trim();
            var componentName = "get a call back form";
            var productId='';
            inputfieldInteraction(fieldName,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Get Call Back Form Gender Dropdown Analytics End

//Get Call Back Form Button Analytics Start

export function getCallBackButtons(e){
    var ctaText = e.innerText.trim();
    var fetchType = '';
    var dob = e.closest(".getcallback-tab-section").querySelector(".email-gender-wrapper #datecalender").value;
    var policyNo = '';
    var userType = e.closest(".cmp-tabs").querySelector(".cmp-tabs__tablist .cmp-tabs__tab--active").innerText.trim();
    var componentName = "get a call back form";
    var productId='';
    getacallbackctaClick(ctaText,fetchType,dob,policyNo,userType,componentName,productId);
}

//Get Call Back Form Button Analytics End

//Book A Call Button Analytics Start

export function bookaCallButton(e){
    var date = e.closest(".ask-popup").querySelector("form .pick-date #caldate-timeSlot").value;
    var timeSlot = e.closest('form.validForm').querySelector(".book-slot .select").placeholder;
    var applicationId = "";
    var productId='';
    bookaCall(date,timeSlot,applicationId,productId);
}

//Book A Call Button Analytics End