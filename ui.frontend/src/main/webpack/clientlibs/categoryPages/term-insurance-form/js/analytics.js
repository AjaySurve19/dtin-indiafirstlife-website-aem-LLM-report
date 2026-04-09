import { ctaInteraction , generatequotestepOne , generatequotestepTwo } from "../../../analytics/js/data-layer";

export function anayticsForStepOne(){
    var planName = $('.term-insurance-banner-left .radiance-smart-invest-plan-teser .cmp-teaser__description h1').text().trim() 
                    ? $('.term-insurance-banner-left .radiance-smart-invest-plan-teser .cmp-teaser__description h1').text().trim()
                    : $('.prod-detail-leftupper .cmp-teaser__description h1').text().trim(); 
    var dob = $('#dateinput').val(); 
    var gender = $('.term-campaign-dropdown.gender .selectedText').text().trim(); 
    var resident = $('.term-campaign-dropdown.resident .selectedText').text().trim();
    var componentName = "category page form"; 
    var productId = $('input[name="productId"]').val(); 
    generatequotestepOne(planName,dob,gender,resident,componentName,productId);
}

export function anayticsForStepTwo(detailsObj){
    var planName = $('.term-insurance-banner-left .radiance-smart-invest-plan-teser .cmp-teaser__description h1').text().trim() 
                    ? $('.term-insurance-banner-left .radiance-smart-invest-plan-teser .cmp-teaser__description h1').text().trim()
                    : $('.prod-detail-leftupper .cmp-teaser__description h1').text().trim(); 
    var mobileNo = detailsObj.basicDetails.policyHolder.mobileNumber; 
    var emailId = detailsObj.basicDetails.policyHolder.emailId;
    var pinCode = detailsObj.basicDetails.policyHolder.pincode;
    var occupation = detailsObj.basicDetails.policyHolder.occupation;
    var annualIncome = detailsObj.basicDetails.policyHolder.annualIncome;
    var optingforlimitedPeriod = $('.term-campaign-dropdown.iflemployee li.active').text().trim();
    var leadId = detailsObj.basicDetails.policyHolder.leadId;
    var leadSource = $('input[name="leadSource"]').val(); 
    var componentName = "category page form"; 
    var productId = $('input[name="productId"]').val(); 
    generatequotestepTwo(planName,mobileNo,emailId,pinCode,occupation,annualIncome,optingforlimitedPeriod,leadId,leadSource,componentName,productId);
}

//button
try{
    var calPremiumCta = document.querySelectorAll('.calculate-premium-with-bg .cmp-teaser__action-container a');
    if( calPremiumCta.length > 0 ){
        calPremiumCta.forEach(function(ele){
            ele.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = $(".calculate-premium-with-bg .cmp-teaser__title").text().trim();
                var componentName = "advisor teaser";
                ctaInteraction(ctaText,ctaTitle,componentName,'','');
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

//desc anchor tag
try{
    var calPremiumDesc = document.querySelectorAll('.calculate-premium-with-bg .cmp-teaser__description a');
    if( calPremiumDesc.length > 0 ){
        calPremiumDesc.forEach(function(ele){
            ele.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = $(".calculate-premium-with-bg .cmp-teaser__title").text().trim();
                var componentName = "advisor teaser";
                ctaInteraction(ctaText,ctaTitle,componentName,'','');
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

try{
    var rightTermPlanCta = document.querySelectorAll('.right-term-plan .cmp-teaser__action-container a');
    if( rightTermPlanCta.length > 0 ){
        rightTermPlanCta.forEach(function(ele){
            ele.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = $(".right-term-plan .text .cmp-text").text().trim();
                var componentName = "ask expert popup teaser";
                ctaInteraction(ctaText,ctaTitle,componentName,'','');
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

try {
    var teaserLinks = document.querySelectorAll('.how-to-choose-mainteaser .cmp-teaser__description a');

    if (teaserLinks.length > 0) {
        teaserLinks.forEach(function (ele) {
            ele.addEventListener('click', function (e) {
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = $('.feature-term-insurance .text:not(.cards-main-title) .cmp-text').text().trim();
                var componentName = $('.feature-term-insurance .text.cards-main-title .cmp-text').text().trim();

                ctaInteraction(ctaText, ctaTitle, componentName, '', '');
            });
        });
    }
} catch (error) {
    console.error('Element not found', error);
}