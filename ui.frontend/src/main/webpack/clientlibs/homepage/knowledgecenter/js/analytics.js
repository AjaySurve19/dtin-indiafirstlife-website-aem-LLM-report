/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';
import { tabInteraction } from '../../../analytics/js/data-layer';
import { knowledgecenterInteraction } from '../../../analytics/js/data-layer';

try {
    var viewAllCta = document.querySelector('.knowledgecenter-main .adv-click');
    var knowledgeCenterTabs = document.querySelectorAll('.knowledgecenter-main .kldc-rhs .kldc-type span');
    // var knowledgeCenterCardButton = document.querySelectorAll('.knowledgecenter-main .kldc-body .kldc-card .kldc-rdm-btn'); // analytics changes
    var knowledgeCenterCardButton = document.querySelectorAll('.knowledgecenter-main .kldc-body .kldc-card .kldc-card-link');

    if (viewAllCta) {
        viewAllCta.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            if(!ctaText){
                ctaText = event.target.previousElementSibling.textContent.trim();
            }
            var ctaTitle = document.querySelector(".knowledgecenter-main .knowledgecenter-heading .kldc-title").textContent.trim();
            
            ctaInteraction(ctaText, ctaTitle, 'knowledge center', ' ')
        });
    }

    if (knowledgeCenterTabs.length > 0) {
        knowledgeCenterTabs.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var tabTitle = event.target.textContent.trim();
                var ctaTitle = document.querySelector(".knowledgecenter-main .knowledgecenter-heading .kldc-title").textContent.trim();
                tabInteraction(tabTitle, ctaTitle, 'knowledge center', ' ');
            });
        });
    }

    if (knowledgeCenterCardButton.length > 0) {
        knowledgeCenterCardButton.forEach(function (element) {
            element.addEventListener('click', function (event) {
                if(document.querySelector('.knowledgecenter-main .kldc-rhs .kldc-type span.active')){
                    var tabTitle = document.querySelector('.knowledgecenter-main .kldc-rhs .kldc-type span.active').textContent.trim();
                }
                else{
                    var tabTitle = "blogs";
                }
                var ctaText = event.target.textContent.trim();
                var ctaTitle = event.target.closest('.kldc-card').querySelector('.kldc-card-title').textContent.trim();
                var knowledgecentercbtn = event.target.closest(".kldc-card-body").querySelector(".chip-text").textContent.trim();
                var componentName = 'knowledge center';
                knowledgecenterInteraction(tabTitle,ctaText,ctaTitle,knowledgecentercbtn,componentName);
            });
        });
    }

} catch (err) {
    console.error("Analytics Failed" + err.message);
}