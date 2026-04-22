import { ctaInteraction } from "../../../analytics/js/data-layer";

try {
    var investmentCards = document.querySelectorAll('.banner-cards-carousel .cmp-teaser__link');

    if (investmentCards.length > 0) {
        investmentCards.forEach(function (ele) {
            ele.addEventListener('click', function (e) {
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = $('.eligibility-criteria-teaser .cmp-teaser__pretitle').text().trim();
                var componentName = "banner cards";

                ctaInteraction(ctaText, ctaTitle, componentName, '', '');
            });
        });
    }
} catch (error) {
    console.error('Element not found', error);
}

try {
    var checkFundCta = document.querySelectorAll('.button-bluebg a');

    if (checkFundCta.length > 0) {
        checkFundCta.forEach(function (ele) {
            ele.addEventListener('click', function (e) {
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = "";
                var componentName = "investment plans";

                ctaInteraction(ctaText, ctaTitle, componentName, '', '');
            });
        });
    }
} catch (error) {
    console.error('Element not found', error);
}