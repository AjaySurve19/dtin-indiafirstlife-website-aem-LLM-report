import { ctaInteraction } from '../../../analytics/js/data-layer';

//Contact Us CTA Analytics Start

try{
    var contactUsCTA = document.querySelectorAll('.got-a-query-container .got-a-query-custom-container .got-a-query-section .gotaquery-cards a');
    contactUsCTA.forEach(function(element){
        element.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = e.currentTarget.closest(".got-a-query-container").querySelector(".got-a-query-container .cmp-text") ? e.currentTarget.closest(".got-a-query-container").querySelector(".got-a-query-container .cmp-text").innerText.trim() : '';
                var componentName = "got a query section";
                var productId='';
                ctaInteraction(ctaText,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Contact Us CTA Analytics End