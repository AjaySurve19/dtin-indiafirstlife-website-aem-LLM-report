import { ctaInteraction } from '../../../analytics/js/data-layer';
// Brand Launch Sticky Popup analytics START

try{
    var brandLaunchStickyPopup = document.querySelectorAll('.bl-entry-popup .cmp-teaser__content .cmp-teaser__action-container .cmp-teaser__action-link');
    if(brandLaunchStickyPopup){
        brandLaunchStickyPopup.forEach(function (btn) {    
            btn.addEventListener('click', function(e){
                var ctaText = e.currentTarget?.innerText.trim();
                var ctaTitle = e.currentTarget?.closest('.cmp-teaser__content').querySelector('.cmp-teaser__description').innerText.trim();
                var componentName = 'brand-launch-sticky-popup';
                var applicationId='';
                var productId='';
                ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId);
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

// Brand Launch Sticky Popup analytics END