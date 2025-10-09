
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

    crosscloseticontainer.addEventListener('click', function () {
        pwaPopupcontainer.style.display = "none";
        document.querySelector("body").style.overflow = "auto";
    });

    setTimeout(function () {
        if (pwaPopupcontainer) {
            pwaPopupcontainer.style.display = "flex";
            document.querySelector("body").style.overflow = "hidden";
        }
    }, 15000);
})