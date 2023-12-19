/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';

try {
    var viewAllCta = document.querySelector(".why-ifl-container .teaser .cmp-teaser__description p");

    if (viewAllCta) {
        viewAllCta.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            var ctaTitle = event.target.closest(".teaser").querySelector(".cmp-teaser__pretitle").textContent.trim();
            ctaInteraction(ctaText, ctaTitle, 'why india first', ' ', ' ');
        });
    }
} catch (err) {
    console.error("Analytics Failed" + err.message);
}
