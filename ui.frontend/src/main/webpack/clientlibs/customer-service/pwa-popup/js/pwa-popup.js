import { ctaInteraction } from "../../../analytics/js/data-layer";

document.addEventListener('DOMContentLoaded', function () {
    let openticonatiner = document.querySelector(".conCard");
    let pwaPopupcontainer = document.querySelector(".pwa-popup-cont");
    let crosscloseticontainer = document.querySelector(".pwa-popup-cont .cross-close-ticontainer");

    openticonatiner.addEventListener('click', function () {
        if(pwaPopupcontainer){
            pwaPopupcontainer.style.display = "flex";
            document.querySelector("body").style.overflow = "hidden";
        }
        
    });

    crosscloseticontainer.addEventListener('click', function (elem) {
        pwaPopupcontainer.style.display = "none";
        document.querySelector("body").style.overflow = "auto";
        ctaInteraction('close icon',elem.currentTarget?.closest(".pwa-popup-cont").querySelector(".pwa-popup-lev-one .pwa-left .text.bold-italic-text .cmp-text")?.innerText.trim().replaceAll('\n',' '),'pwa popup','','');
    });

    setTimeout(function () {
        if (pwaPopupcontainer) {
            pwaPopupcontainer.style.display = "flex";
            document.querySelector("body").style.overflow = "hidden";
        }
    }, 10000);
})