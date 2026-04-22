import {ctaInteraction} from "../../../analytics/js/data-layer";

//Contact Card CTA Analytics Start

try{
    var contactCardCTA=document.querySelectorAll(".conCard .cmp-teaser__title .cmp-teaser__title-link");
    contactCardCTA.forEach(function(event){
        event.addEventListener( "click" , function(e){
            var ctaText=e.currentTarget.innerText.trim();
            var ctaTitle=e.currentTarget.closest(".cmp-teaser__content").querySelector(".cmp-teaser__description").innerText.trim();
            var componentName="Contact Card";
            var applicationId="";
            var productId="";
            ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId);
        });
    });
    }catch(e){
    console.error(e);
}

//Branch Locator Locate Me Button Analytics End