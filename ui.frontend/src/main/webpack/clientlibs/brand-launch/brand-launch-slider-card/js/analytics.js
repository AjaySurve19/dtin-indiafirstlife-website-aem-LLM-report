import { ctaInteraction } from '../../../analytics/js/data-layer';
// Brand Launch Slider Cards analytics START

try{
    var brandLaunchSliderCards = document.querySelectorAll('.bl-sc .bl-sc-slider .bl-sc-cards-wrap .bl-sc-cards .bl-sc-cards-content .bl-sc-cards-cta-wrap .bl-sc-cards-cta');
    if(brandLaunchSliderCards){
        brandLaunchSliderCards.forEach(function (btn) {    
            btn.addEventListener('click', function(e){
                var ctaText = e.currentTarget?.innerText.trim();
                var ctaTitle = e.currentTarget.closest('.bl-sc-cards').querySelector('.bl-sc-cards-title')?.innerText.trim();
                var componentName = e.currentTarget.closest('.bl-sc').querySelector('.bl-sc-title')?.innerText.trim() ? e.currentTarget.closest('.bl-sc').querySelector('.bl-sc-title')?.innerText.trim() : 'brand-launch';
                var applicationId='';
                var productId='';
                ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId);
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

// Brand Launch Slider Cards analytics END