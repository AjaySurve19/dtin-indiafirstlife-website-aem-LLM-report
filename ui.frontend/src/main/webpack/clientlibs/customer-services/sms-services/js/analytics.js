import { tabInteraction } from '../../../analytics/js/data-layer';

//Register Claim Banner Continue Button Analytics Start

try{
    var registerClaimTabs = document.querySelectorAll('.sms-services-container  .sms-service-tabs .cmp-tabs__tablist .cmp-tabs__tab');
    registerClaimTabs.forEach(function(element){
        element.addEventListener('click', function(e){
                var tabTitle = e.currentTarget.innerText.trim();
                var ctaTitle = e.currentTarget.closest(".sms-services-container").querySelector(".sms-services-container .cmp-text").innerText.trim();
                var componentName = "sms services tabs";
                if(e.currentTarget.closest(".investment-tab-container")){
                    componentName = "investment tabs";
                    ctaTitle="";
                }
                var productId='';
                if(!e.currentTarget.closest(".tab-analytics-fix")){
                    tabInteraction(tabTitle,ctaTitle,componentName,productId);
                }
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Register Claim Banner Continue Button Analytics End