
import { ctaInteraction } from '../../../analytics/js/data-layer';

//Calci Banner CTA Analytics Start

try{
    var taxCalciBannerCTA = document.querySelectorAll('.calc-banner .teaser .cmp-teaser__content .cmp-teaser__action-container .cmp-teaser__action-link');
    if(taxCalciBannerCTA){
        taxCalciBannerCTA.forEach(function(element){
        element.addEventListener('click', function(e){
            var ctaText = e.currentTarget.textContent.trim();   
            var ctaTitle = e.currentTarget.closest(".teaser").querySelector(".cmp-teaser__content .cmp-teaser__title").textContent.trim();
            var componentName = 'calci-banner';
            var productId='';
            ctaInteraction(ctaText,ctaTitle,componentName,productId);
        });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

//Calci Banner CTA Analytics End