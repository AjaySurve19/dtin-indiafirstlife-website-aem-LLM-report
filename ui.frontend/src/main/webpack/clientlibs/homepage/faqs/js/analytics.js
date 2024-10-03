/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';
import { widgetInteraction } from '../../../analytics/js/data-layer';
import { faqClick } from '../../../analytics/js/data-layer';
// let onloadFAQDAClick = false;
try {
    var viewAllCta = document.querySelector(".faq-component .cmp-teaser__description");
    var faqTabs = document.querySelectorAll(".faq-component .tabs .cmp-tabs__tab");
    var faqQues = document.querySelectorAll('.faq-component .cmp-contentfragment');

    if (viewAllCta) {
        viewAllCta.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            if(!ctaText){
                ctaText = event.target.previousElementSibling.textContent.trim();
            }
            var ctaTitle = event.target.closest('.teaser').querySelector('.cmp-teaser__title').textContent.trim();
            ctaInteraction(ctaText, ctaTitle, 'faq component', ' ')
        });
    }

    if (faqTabs.length > 0) {
        faqTabs.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var ctaText = event.target.textContent.trim();
                var ctaTitle = '';
                if(document.querySelector(".faq-component .cmp-teaser__title"))
                    // ctaTitle = document.querySelector(".faq-component .cmp-teaser__title").textContent.trim();
                    ctaTitle = event.target.parentElement.parentElement.parentElement.parentElement.querySelector('.teaser .cmp-teaser__title').textContent.trim();
                if (event.currentTarget.closest(".tab-analytics-fix")) {
                    widgetInteraction(ctaText, ctaTitle, 'fund portfolio', ' ');
                } else {
                    widgetInteraction(ctaText, ctaTitle, 'faq component', ' ');
                }
            });
        });
    }

    if (faqQues.length > 0) {
        faqQues.forEach(function (element) {
            element.addEventListener('click', function (event) {
                // if (!onloadFAQDAClick) {
                //     onloadFAQDAClick = true;
                //     return;
                // }
                if(event.currentTarget.querySelector(".cmp-contentfragment__title.negative")){
                    var ctaText = event.target.textContent.trim();
                    var ctaTitle = '';
                    if (event.target.closest('.cmp-tabs')) {
                        ctaTitle = event.target.closest('.cmp-tabs').querySelector('.cmp-tabs__tablist .cmp-tabs__tab--active').textContent.trim();
                    } else {
                        if(event.target.closest('.faq-component').querySelector('.ifl-title .cmp-title__text')){
                            ctaTitle = event.target.closest('.faq-component').querySelector('.ifl-title .cmp-title__text').textContent.trim();
                        }
                        else{
                            ctaTitle = window.location.href.split("/").pop().split(".")[0].split("#")[0];
                        }
                    }
                    // var ctaTitle = event.target.closest('.cmp-tabs') ? event.target.closest('.cmp-tabs').querySelector('.cmp-tabs__tablist .cmp-tabs__tab--active').textContent.trim() : '';
                    faqClick(ctaText, ctaTitle, 'faq component', '');
                }
            });
        });
    }

} catch (err) {
    console.error("Analytics Failed" + err.message);
}