import { ctaInteraction } from "../../../analytics/js/data-layer";

try{
    var premiumBtn = document.querySelectorAll('.premium-btn');
    if( premiumBtn.length > 0 ){
        premiumBtn.forEach(function(ele){
            ele.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var parentTab = e.currentTarget.closest('.term-tab-content');
                var titleElement = parentTab.querySelector('.content-title');
                var ctaTitle = titleElement ? titleElement.innerText.trim() : '';
                var componentName = $('.who-buy-term-plan .text.cards-main-title .cmp-text').text().trim();
                ctaInteraction(ctaText,ctaTitle,componentName,'','');
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}