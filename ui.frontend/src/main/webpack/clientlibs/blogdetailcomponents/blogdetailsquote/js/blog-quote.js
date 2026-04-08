import { ctaInteraction } from '../../../analytics/js/data-layer';

//Calci Banner CTA Analytics Start

try{
    var quoteBannerCTA = document.querySelectorAll('.blog-detail-quote .get-quote-btn');
    if(quoteBannerCTA){
        quoteBannerCTA.forEach(function(element){
        element.addEventListener('click', function(e){
            var ctaText = e.currentTarget.textContent.trim();   
            var ctaTitle = e.currentTarget.parentElement.querySelector(".blogquote-title").innerText;
            var componentName = 'Blog Quote Banner';
            var productId='';
            ctaInteraction(ctaText,ctaTitle,componentName,productId);
        });
        });
    }
} catch(error){
    console.error('Element not found', error);
}