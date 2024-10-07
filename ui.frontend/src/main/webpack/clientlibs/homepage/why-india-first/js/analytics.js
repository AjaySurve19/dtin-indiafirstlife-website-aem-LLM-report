/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';

try {
    var viewAllCta = document.querySelector(".why-ifl-container .teaser .cmp-teaser__description p");
    var cardCtas = document.querySelectorAll(".why-ifl-container .ifl-teaser-wrap .why-ifl-teaser .cmp-teaser__description");

    if (viewAllCta) {
        viewAllCta.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            if(!ctaText == "" || event.target.previousElementSibling){
                ctaText = event.target.previousElementSibling.textContent.trim();
            }
            else { 
                ctaText = event.target.closest("a").textContent.trim();
            }
            var ctaTitle = event.target.closest(".teaser").querySelector(".cmp-teaser__pretitle").textContent.trim();
            ctaInteraction(ctaText, ctaTitle, 'why indiafirst life', ' ', ' ');
        });
    }

    if (cardCtas.length > 0) {
        cardCtas.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var ctaText = event.target.textContent.trim();
                var ctaTitle = event.target.closest('.why-ifl-container').querySelector(".teaser .cmp-teaser__pretitle").textContent.trim();
                ctaInteraction(ctaText,ctaTitle,'why indiafirst life',' ');
            });
        });
    }
} catch (err) {
    console.error("Analytics Failed" + err.message);
}
