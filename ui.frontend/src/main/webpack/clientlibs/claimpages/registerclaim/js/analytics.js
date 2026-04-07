import { bannerInteraction } from '../../../analytics/js/data-layer';

//Register Claim Banner Continue Button Analytics Start

try{
    var registerClaimBanner = document.querySelector('.register-claim-container .register-claim-leftsection .cmp-button');
    registerClaimBanner.addEventListener('click', function(e){
            var bannerText = e.currentTarget.innerText.trim();
            var bannerTitle = e.currentTarget.closest(".register-claim-leftsection").querySelector(".title .cmp-title__text").innerText.trim();
            var bannerPosition = 0;
            var componentName = "customer service left banner";
            var productId='';
            bannerInteraction(bannerText,bannerTitle,bannerPosition,componentName,productId);
    });
} catch(error){
    console.error('Element not found', error);
}

//Register Claim Banner Continue Button Analytics End

import { ctaInteraction } from '../../../analytics/js/data-layer';

//Contact Us CTA Analytics Start

try{
    var registerDescCTA = document.querySelectorAll('.register-claim-container .disclaimer .disclaimer-content .disclaimer-content__link');
    registerDescCTA.forEach(function(element){
        element.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = e.currentTarget.previousElementSibling.innerText.trim();
                var componentName = "claim banner form bottom";
                var productId='';
                ctaInteraction(ctaText,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Contact Us CTA Analytics End