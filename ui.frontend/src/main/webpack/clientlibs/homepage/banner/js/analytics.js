/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';
import { bannerInteraction } from '../../../analytics/js/data-layer';

try{
// var bannerCard = document.querySelectorAll(".banner .banner__left .banner-cards .banner-cards__item");
var bannerButtons = document.querySelectorAll(".banner__right .video-card .cmp-teaser .cmp-teaser__action-container a");

// if (bannerCard.length > 0) {
//     bannerCard.forEach(function (element) {
//         element.addEventListener('click', function (event) {
//             var ctaTitle = document.querySelector('.banner .banner__left .banner__left-text').textContent.trim().replace(/\n/g, ' ');
//             var ctaText = event.target.textContent.trim();
//             ctaInteraction(ctaText,ctaTitle,'home page banner left','');
//         });
//     });
// }

if (bannerButtons.length > 0) {
    if(!document.querySelector(".banner__right.productPageAnalytics")){
    bannerButtons.forEach(function (element) {
        element.addEventListener('click', function (event) {
            var bannerTitle = event.target.closest(".video-card").querySelector(".cmp-teaser .cmp-teaser__description").textContent.trim().replace(/\n/g, ' ');
            var bannerText = event.target.textContent.trim();
            var bannerPosition = document.querySelector('.banner__right .slick-active').getAttribute('data-slick-index');

            bannerInteraction(bannerText,bannerTitle,bannerPosition,'home right slider banner',' ');
        });
    });
}
}
}catch(err){
    console.error("Analytics Failed" + err.message);
}

//customer Service Right CTA Analytics Start

try{
    var registerDescCTA = document.querySelectorAll('.banner .customer-service-left__section  .button .cmp-button');
    if(registerDescCTA != null)
    {

        registerDescCTA.forEach(function(element){
            element.addEventListener('click', function(e){
                    var bannerText = e.currentTarget.innerText.trim();
                    var bannerTitle = e.currentTarget.closest(".banner").querySelector(".title .cmp-title__text").innerText.trim();
                    var bannerPosition =0;
                    var componentName ="customer service left banner";
                    var productId='';
                    bannerInteraction(bannerText,bannerTitle,bannerPosition,componentName,productId)
            });
        });
    }
   
} catch(error){
    console.error('Element not found', error);
}

//customer Service Right CTA Analytics End

//Banner Blue Box CTA Analytics Start

try{
    var bannerBlueBox = document.querySelector('.banner .banner__left  .banner-desclaimer .cmp-teaser__link');
    if(bannerBlueBox != null)
    {
        bannerBlueBox.addEventListener('click', function(e){
            var ctaText = e.currentTarget.querySelector(".cmp-teaser__description p b").innerText.trim();
            var ctaTitle = e.currentTarget.querySelector(".cmp-teaser__description p").innerText.replace(ctaText,"").trim();
                ctaInteraction(ctaText,ctaTitle,"homepage banner left",'','');
        });
    }
   
} catch(error){
    console.error('Element not found', error);
}

//Banner Blue Box CTA Analytics End