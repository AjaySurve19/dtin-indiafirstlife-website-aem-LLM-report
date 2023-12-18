/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';

try{
    var aboutUsCta = document.querySelector(".compassionate-claim-main-container .teaser .cmp-teaser__action-link");

    if (aboutUsCta) {
        aboutUsCta.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            var ctaTitle = event.target.closest(".teaser").querySelector(".cmp-teaser__pretitle").textContent.trim();
            ctaInteraction(ctaText,ctaTitle,'compassionate claim main',' ')
        });
    }
}catch(err){
    console.error("Analytics Failed" + err.message);
}