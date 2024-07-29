import { planstepContinue , plansteppreviousClick , planstepleadCreated , ctaInteraction } from '../../../analytics/js/data-layer';

//plan Continue Analytics Start
var selectedBannerCard;

export function bannerCardAnalytics(event) {
    var ctaTitle = document.querySelector('.banner .banner__left .banner__left-text').textContent.trim().replace(/\n/g, ' ');
    selectedBannerCard = event.currentTarget.textContent.trim();
    ctaInteraction(selectedBannerCard,ctaTitle,'home page banner left','','');
}

//plan Continue Analytics Start

//plan Continue Analytics Start

export function planContinueAnalytics(e){
    var planName = selectedBannerCard;
    var popupElems = Array.from(e.currentTarget.closest(".chid-plan-section").querySelectorAll(".child-plan-step"));
    var stageName = popupElems.filter(function (ele) {
        return getComputedStyle(ele).getPropertyValue('display') == 'block';
    });
    stageName = stageName[0].querySelector(".child-plan-content .child-plan-heading").innerText.trim();
    var componentName = planName;
    var productId = '';
    planstepContinue(planName,stageName,componentName,productId);
}

// plan Continue Analytics End

// plan Previous Analytics Start

export function planPrevAnalytics(e){
    var planName = selectedBannerCard;
    var popupElems = Array.from(e.currentTarget.closest(".chid-plan-section").querySelectorAll(".child-plan-step"));
    var stageName = popupElems.filter(function (ele) {
        return getComputedStyle(ele).getPropertyValue('display') == 'block';
    });
    stageName = stageName[0].querySelector(".child-plan-content .child-plan-heading").innerText.trim();
    var componentName = planName;
    var productId='';
    plansteppreviousClick(planName,stageName,componentName,productId);
}

// plan Previous Analytics End

//plan Created Analytics Start

export function planCreatedAnalytics(e, leadId, suggestedProduct){
    var planName=selectedBannerCard;
    var popupElems = Array.from(e.target.closest(".chid-plan-section").querySelectorAll(".child-plan-step"));
    var stageName = popupElems.filter(function (ele) {
        return getComputedStyle(ele).getPropertyValue('display') == 'block';
    });
    stageName = stageName[0].querySelector(".child-plan-content").innerText.trim();
    var mobileNo=e.target.closest(".chid-plan-section").querySelector(".popup7 [data-key='MobileNo']").value;
    var emailId=e.target.closest(".chid-plan-section").querySelector(".popup7 [data-key='emailaddressValidation']").value;
    var gender = e.target.closest(".chid-plan-section").querySelector(".popup3 .step1-gender .gender-tab.active").innerText.trim();
    var optformarketlinkedPlan = '';
    if (e.target.closest(".chid-plan-section").querySelector(".popup7 .tab-section .tab-content .chosenBtn.active")) {
        optformarketlinkedPlan = e.target.closest(".chid-plan-section").querySelector(".popup7 .tab-section .tab-content .chosenBtn.active").innerText.trim();
    }
    var componentName = e.target.closest(".chid-plan-section").querySelector(".child-plan-tittle").innerText.trim();
    var productId='';
    planstepleadCreated(planName,stageName,leadId,"Homepage Goals",mobileNo,emailId,gender,optformarketlinkedPlan,suggestedProduct.split("/").pop(),componentName,productId);
}

//plan Created Analytics End