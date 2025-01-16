
import { ctaInteraction } from "../../analytics/js/data-layer";

document.addEventListener('DOMContentLoaded', function () {
    $('.it-campaign-banner .teaser-with-picture-tag .cmp-teaser__content .cmp-teaser__action-container .cmp-teaser__action-link').on('click', function (event) {
        let ctaText = event.currentTarget.innerText.trim();
        let ctaTitle = event.currentTarget.closest(".teaser").querySelector(".cmp-teaser__title").innerText.trim();
        let componentName = "Income Tax Banner";
        ctaInteraction(ctaText,ctaTitle,componentName,"","");
    });
});