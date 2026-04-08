import { tabInteraction } from "../../analytics/js/data-layer";

//Feedback Form Tabs Analytics Start

try{
    var quickpayTab = document.querySelectorAll('.quickpay-option-main-container .quickpay-option-tab .cmp-tabs .cmp-tabs__tablist .cmp-tabs__tab');
    if(quickpayTab){
        quickpayTab.forEach(function(element){
            element.addEventListener('click', function(e){
                var tabTitle = e.currentTarget.textContent.trim();
                var ctaTitle = "";
                var componentName = "quick pay";
                var productId='';
                tabInteraction(tabTitle,ctaTitle,componentName,productId);
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

//Feedback Form Tabs Analytics End