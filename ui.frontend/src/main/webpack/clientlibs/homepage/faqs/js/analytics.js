/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';
import { widgetInteraction } from '../../../analytics/js/data-layer';

try{
    var viewAllCta = document.querySelector(".faq-component .cmp-teaser__description");
    var faqTabs = document.querySelectorAll(".faq-component .tabs .cmp-tabs__tab");

    if(viewAllCta){
        viewAllCta.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            var ctaTitle = event.target.closest('.teaser').querySelector('.cmp-teaser__title').textContent.trim();
            ctaInteraction(ctaText,ctaTitle,'faq component',' ')
        });
    }

    if (faqTabs.length > 0) {
        faqTabs.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var ctaText = event.target.textContent.trim();
                var ctaTitle = document.querySelector(".faq-component .cmp-teaser__title").textContent.trim();
                widgetInteraction(ctaText,ctaTitle,'faq component',' ');
            });
        });
    }

}catch(err){
    console.error("Analytics Failed" + err.message);
}