document.addEventListener('DOMContentLoaded', function () {
    let openticonatiner = document.querySelector(".conCard");
    let equityPopupcontainer = document.querySelector(".equity-popup-cont");
    let crosscloseticontainer = document.querySelector(".equity-popup-cont .cross-close-ticontainer");

    openticonatiner.addEventListener('click', function () {
        if(equityPopupcontainer){
            equityPopupcontainer.style.display = "flex";
            document.querySelector("body").style.overflow = "hidden";
        }
        
    });

    crosscloseticontainer.addEventListener('click', function () {
        equityPopupcontainer.style.display = "none";
        document.querySelector("body").style.overflow = "auto";
    });

    setTimeout(function () {
        if (equityPopupcontainer) {
            equityPopupcontainer.style.display = "flex";
            document.querySelector("body").style.overflow = "hidden";
        }
    }, 15000);
})