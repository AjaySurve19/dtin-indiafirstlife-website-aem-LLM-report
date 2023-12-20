/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';
import { bannerInteraction } from '../../../analytics/js/data-layer';

try{
var bannerCard = document.querySelectorAll(".banner .banner__left .banner-cards .banner-cards__item");
var bannerButtons = document.querySelectorAll(".banner__right .video-card .cmp-teaser .cmp-teaser__action-container a");

if (bannerCard.length > 0) {
    bannerCard.forEach(function (element) {
        element.addEventListener('click', function (event) {
            var ctaTitle = document.querySelector('.banner .banner__left .banner__left-text').textContent.trim().replace(/\n/g, ' ');
            var ctaText = event.target.textContent.trim();
            ctaInteraction(ctaText,ctaTitle,'home page banner left','');
        });
    });
}

if (bannerButtons.length > 0) {
    bannerButtons.forEach(function (element) {
        element.addEventListener('click', function (event) {
            var bannerTitle = document.querySelector(".banner__right .video-card .cmp-teaser .cmp-teaser__description").textContent.trim().replace(/\n/g, ' ');
            var bannerText = event.target.textContent.trim();
            var bannerPosition = document.querySelector('.banner__right .slick-active').getAttribute('data-slick-index');

            bannerInteraction(bannerText,bannerTitle,bannerPosition,'home right slider banner',' ');
        });
    });
}
}catch(err){
    console.error("Analytics Failed" + err.message);
}
