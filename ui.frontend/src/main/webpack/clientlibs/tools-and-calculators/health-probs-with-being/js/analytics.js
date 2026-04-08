import { tabInteraction } from '../../../analytics/js/data-layer';

//Contact Us CTA Analytics Start

try{
    var hpdCTA = document.querySelectorAll('.health-probs-with-being-main .content-cont .tabs .cmp-tabs__tablist .cmp-tabs__tab');
    hpdCTA.forEach(function(element){
        element.addEventListener('click', function(e){
                var tabTitle = e.currentTarget.innerText.trim();
                var ctaTitle = e.currentTarget.closest(".content-cont").querySelector(".text .cmp-text").innerText.trim();
                var componentName = "bmi calculator";
                var productId='';
                tabInteraction(tabTitle,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Contact Us CTA Analytics End