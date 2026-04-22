import { ctaInteraction } from "../../../analytics/js/data-layer";

const bannerCards = document.querySelectorAll(".protect-term-insurance .banner-card-redirect");

if(bannerCards){
    bannerCards.forEach(function (bannerCard) {
        bannerCard.addEventListener("click", function (event) {
            event.stopImmediatePropagation();
            var ctaText = event.currentTarget.querySelector('.banner-text')?.textContent.trim();
            var ctaTitle = "";
            var componentName = "banner card";
            ctaInteraction(ctaText,ctaTitle,componentName,'','');
        });

    });
}
