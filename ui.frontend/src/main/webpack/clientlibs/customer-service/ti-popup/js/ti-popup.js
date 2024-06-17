document.addEventListener('DOMContentLoaded', function () {
    let openticonatiner = document.querySelector(".conCard");
    let targetinvestcontainer = document.querySelector(".ti-popup-main");
    let crosscloseticontainer = document.querySelector(".ti-popup-main .cross-close-ticontainer");

    openticonatiner.addEventListener('click', function(){
        targetinvestcontainer.style.display = "flex";
        document.querySelector("body").style.overflow = "hidden";
    });

    crosscloseticontainer.addEventListener('click', function(){
        targetinvestcontainer.style.display = "none";
        document.querySelector("body").style.overflow = "auto";
    });

})

