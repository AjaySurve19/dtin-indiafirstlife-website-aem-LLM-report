import { inputfieldInteraction } from '../../../../analytics/js/data-layer';
import { feedbackfetchDetails } from '../../../../analytics/js/data-layer';
import { tabInteraction } from '../../../../analytics/js/data-layer';

//Feedback Form Analytics Start

try{
    var feedbackFormInput = document.querySelectorAll('.getcallback-container .email-bdate-btn-wrapper .email-wrapper .input_wrapper input');
    feedbackFormInput.forEach(function(element){
        element.addEventListener('focusout', function(e){
            if(e.target.value != '' && e.currentTarget.closest(".input_wrapper")){
                var fieldName = e.currentTarget.closest(".email-wrapper").querySelector("label[for='" + e.target.id + "']").textContent.trim();
                var componentName = "feedback form";
                if(e.currentTarget.closest(".tabs")){
                    componentName = "get a call back form";
                }
                var productId='';
                inputfieldInteraction(fieldName,componentName,productId);
            }
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Feedback Form Analytics End

//Feedback Form DOB Analytics Start

export function FeedbackDateAnalytics(e){
    var fieldName = 'dob';
    var componentName = "feedback form";
    if(e.closest(".tabs")){
        componentName = "get a call back form";
    }
    var productId='';
    inputfieldInteraction(fieldName,componentName,productId);
}

//Feedback Form DOB Analytics End

//Feedback Form Button Analytics Start

export function feedbackFormButton(e){
    var fetchType = e.currentTarget.closest(".email-bdate-btn-wrapper").querySelector(".email-date-wrapper .email-wrapper .policylabel:not(.dsp-none)").textContent.trim();
    var dob = e.currentTarget.closest(".email-bdate-btn-wrapper").querySelector(".bdate-wrapper #cal-inp-cmp").value;
    var policyNo = "";
    if(e.currentTarget.closest(".email-bdate-btn-wrapper").querySelector(".email-date-wrapper .email-wrapper .policylabel:not(.dsp-none)").innerText.trim() == "Policy No"){
        policyNo = e.currentTarget.closest(".email-bdate-btn-wrapper").querySelector(".email-date-wrapper .email-wrapper [data-key='policyNumber']").value;
    }
    var componentName = "feedback form";
    if(e.currentTarget.closest(".tabs")){
        componentName = "get a call back form";
    }
    var productId='';
    feedbackfetchDetails(fetchType,dob,policyNo,componentName,productId);
}

//Feedback Form Button Analytics End


//Feedback Form Tabs Analytics Start

try{
    var feedbackFormTabs = document.querySelectorAll('.get-callback-main .cmp-tabs .cmp-tabs__tablist .cmp-tabs__tab');
    if(feedbackFormTabs){
        feedbackFormTabs.forEach(function(element){
            element.addEventListener('click', function(e){
                var tabTitle = e.currentTarget.textContent.trim();
                var ctaTitle = "";
                var componentName = "feedback form";
                if(e.currentTarget.closest(".tabs")){
                    componentName = "get a call back form";
                }
                var productId='';
                tabInteraction(tabTitle,ctaTitle,componentName,productId);
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

//Feedback Form Tabs Analytics End