/* Analytics Integration */
import { bannerInteraction } from '../../../../analytics/js/data-layer';

try {
    var bannerButton = document.querySelector(".category-banner-container .category-banner-teaser .cmp-teaser__action-container");

    if (bannerButton) {
        bannerButton.addEventListener('click', function (event) {
            var bannerText = event.target.textContent.trim();
            var bannerTitle = event.target.closest(".teaser").querySelector(".cmp-teaser__title").textContent.trim();
            bannerInteraction(bannerText, bannerTitle, '0/1/2…', 'category page top banner', '');
        });
    }
} catch (err) {
    console.error("Analytics Failed" + err.message);
}
