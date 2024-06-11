/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';

try {
    var faqButton= document.querySelectorAll('.frequently-searched-main .fs-links');

    if (faqButton.length > 0) {
        faqButton.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var ctaText = event.target.textContent.trim();
                var ctaTitle = document.querySelector('.frequently-searched-main .cmp-teaser__pretitle').textContent.trim();
                ctaInteraction(ctaText,ctaTitle,'frequently searched topics',' ','');
            });
        });
    }
} catch (err) {
    
}