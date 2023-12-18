/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';

try {
    var discoverBtnCream = document.querySelector(".insurance-kitab .cream-card .cmp-teaser__action-container a");
    var discoverBtnBlue = document.querySelector(".insurance-kitab .blue-card .cmp-teaser__action-container a");

    if (discoverBtnCream) {
        discoverBtnCream.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            ctaInteraction(ctaText, 'insurance ki kitab', 'teaser with picture cream card', '');
        });
    }

    if (discoverBtnBlue) {
        discoverBtnBlue.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            var ctaTitle = document.querySelector(".insurance-kitab .blue-card .cmp-teaser__description h2").textContent.trim();
            ctaInteraction(ctaText, ctaTitle, 'teaser with picture blue card', '');
        });
    }
} catch (err) {

}