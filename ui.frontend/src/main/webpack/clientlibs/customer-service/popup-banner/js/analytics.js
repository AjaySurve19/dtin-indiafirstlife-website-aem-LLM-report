import { ctaInteraction } from '../../../analytics/js/data-layer';
// Popup Banner Cta analytics START

try{
    var popupBannerCtaClick = document.querySelectorAll('.popup-banner .cmp-teaser__content .cmp-teaser__action-container .cmp-teaser__action-link');
    if(popupBannerCtaClick){
        popupBannerCtaClick.forEach(function (btn) {    
            btn.addEventListener('click', function(e){
                var ctaText = e.currentTarget?.innerText.trim();
                var ctaTitle = e.currentTarget?.closest('.cmp-teaser__content').querySelector('.cmp-teaser__pretitle')?.innerText.trim().toLowerCase()+ ' '+e.currentTarget?.closest('.cmp-teaser__content')?.querySelector('.cmp-teaser__title')?.innerText.trim().toLowerCase();
                var componentName = 'popup banner';
                var applicationId='';
                var productId='';
                ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId);
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

// Popup Banner Cta analytics END