/* Analytics Integration */
import { bannerInteraction } from '../../../../analytics/js/data-layer';

try {
    var bannerLeftButton = document.querySelectorAll('.prod-detl-banleft .prod-detail-leftupper .teaser .cmp-teaser__action-container a');
    var bannerRightButton = document.querySelectorAll('.banner__right .teaser .cmp-teaser__action-container a');
    var bannerblue = document.querySelectorAll('.prod-detl-banleft .prod-detail-leftupper .teaser .cmp-teaser__description a');
    if (bannerLeftButton.length > 0) {
        bannerLeftButton.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var bannerText = event.target.textContent.trim();
                var bannerTitle = event.target.closest(".teaser").querySelector(".cmp-teaser__description h1").textContent.trim().replace(/\n/g, ' ');
                bannerInteraction(bannerText, bannerTitle, '0', 'product page left banner', '');
            });
        });
    }
    if (bannerblue.length > 0) {
        bannerblue.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var bannerText = event.target.textContent.trim();
                var bannerTitle = event.target.closest(".teaser").querySelector(".cmp-teaser__description h1").textContent.trim().replace(/\n/g, ' ');
                bannerInteraction(bannerText, bannerTitle, '0', 'product page left banner', '');
            });
        });
    }

    if (bannerRightButton.length > 0) {
        bannerRightButton.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var bannerText = event.target.textContent.trim();
                var bannerTitle = event.target.closest(".teaser").querySelector(".cmp-teaser__description p").textContent.trim().replace(/\n/g, ' ');
                bannerInteraction(bannerText, bannerTitle, '0', 'product page right banner', '');
            });
        });
    }

} catch (err) {
    console.error("Analytics Failed" + err.message);
}
