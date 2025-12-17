import { ctaInteraction } from "../../../analytics/js/data-layer";

document.addEventListener('DOMContentLoaded', function () {
    // let openticonatiner = document.querySelector(".conCard");
    let popUpBannerContainer = document.querySelector(".popup-banner");
    let crosscloseticontainer = document.querySelector(".popup-banner .cross-close-ticontainer");

    // openticonatiner.addEventListener('click', function () {
    //     if(pwaPopupcontainer){
    //         pwaPopupcontainer.style.display = "flex";
    //         document.querySelector("body").style.overflow = "hidden";
    //     }
        
    // });

    crosscloseticontainer.addEventListener('click', function (elem) {
        popUpBannerContainer.style.display = "none";
        document.querySelector("body").style.overflow = "auto";    
    });

    setTimeout(function () {
        if (popUpBannerContainer) {
            popUpBannerContainer.style.display = "flex";
            document.querySelector("body").style.overflow = "hidden";
        }
    }, 30000); /* 11-12-2025 changed from 10 sec to 30 sec */
})