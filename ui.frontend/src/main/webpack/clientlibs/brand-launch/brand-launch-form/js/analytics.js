import { askanexpertctaClick,bookaCall, ctaInteraction } from "../../../analytics/js/data-layer";

//Header Book A Call Form Button Analytics Start

export function getCallBackButtonsHeader(date,timeSlot){
    var applicationId = "ask an expert";
    var productId='';
    bookaCall(date,timeSlot,applicationId,productId);
}

//Header Book A Call Form Button Analytics End

//Header Get Call Back Form Button Analytics Start

export function bookCallButtonHeader(ctaText,mobileNo,gender){
    var applicationId = '';
    var componentName = window.location.pathname.split('/')?.pop();
    var productId='';
    askanexpertctaClick(ctaText,mobileNo,gender,applicationId,productId,componentName);
}

//Header Get Call Back Form Button Analytics End

export function otherCtaAnalytics(e){
    var ctaText = e.currentTarget.innerText.trim();
    var ctaTitle = e.currentTarget.closest('.banner-right-form-content').querySelector('.cards-main-title .cmp-text').innerText.trim();
    var componentName = window.location.pathname.split('/')?.pop();
    ctaInteraction(ctaText,ctaTitle,componentName,'','');
}