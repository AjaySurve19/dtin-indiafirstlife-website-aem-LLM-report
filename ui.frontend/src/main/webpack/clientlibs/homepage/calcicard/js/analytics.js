/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';

try{
    var calculateButton = document.querySelectorAll(".calci-card-section .calci-card .cmp-teaser__action-container");

    if (calculateButton.length > 0) {
        calculateButton.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var ctaText = event.target.textContent.trim();
                var ctaTitle = event.target.closest(".calci-card").querySelector(".cmp-teaser__title").textContent.trim().replace(/\n/g, ' ');
                var componentName = event.target.closest('.calci-card-section').querySelector('.ifl-title .cmp-title__text').textContent.trim().replace(/\n/g, ' ');
                
                ctaInteraction(ctaText,ctaTitle,componentName,'');
            });
        });
    }
}catch(err){
    console.error("Analytics Failed" + err.message);
}