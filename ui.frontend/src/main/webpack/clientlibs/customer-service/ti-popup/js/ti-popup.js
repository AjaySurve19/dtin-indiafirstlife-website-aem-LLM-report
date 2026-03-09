document.addEventListener('DOMContentLoaded', function () {
    let openticonatiner = document.querySelector(".conCard");
    let targetinvestcontainer = document.querySelector(".ti-popup-main");
    let crosscloseticontainer = document.querySelector(".ti-popup-main .cross-close-ticontainer");

    if(openticonatiner){
        openticonatiner.addEventListener('click', function () {
            if(targetinvestcontainer){
                targetinvestcontainer.style.display = "flex";
                document.querySelector("body").style.overflow = "hidden";
            }
        });
    }

    crosscloseticontainer?.addEventListener('click', function () {
        targetinvestcontainer.style.display = "none";
        document.querySelector("body").style.overflow = "auto";
    });

    setTimeout(function () {
    if (targetinvestcontainer) {
        targetinvestcontainer.style.display = "flex";
        document.querySelector("body").style.overflow = "hidden";
    }
    }, 30000);


})

document.addEventListener('DOMContentLoaded', function () {
    let openticonatiner = document.querySelector('.frequently-searched-main .cmp-teaser__content')
    let targetinvestcontainer = document.querySelector(".ti-cgol-main-cont");
    let crosscloseticontainer = document.querySelector(".ti-cgol-main-cont .cmp-container .textimag-choosegoal-teaser .cmp-teaser__image .cmp-image__image");
    if (openticonatiner) {
        openticonatiner.addEventListener('click', function () {
            targetinvestcontainer.style.display = "flex ";
            document.querySelector("body").style.overflow = "hidden";
        });
    }

    crosscloseticontainer.addEventListener('click', function () {
        targetinvestcontainer.style.display = "none";
        document.querySelector("body").style.overflow = "auto";
    });
})

document.addEventListener("DOMContentLoaded", function () {
    const teasers = document.querySelectorAll(".ti-cgol-main-cont .ti-choose-goal .ti-choosegoal-teaser");
    const popups = document.querySelectorAll(".child-plan-calculator");

    teasers.forEach((teaser, index) => {
        teaser.addEventListener("click", function () {
            document.body.style.overflow = "hidden";
            // Hide all popups
            popups.forEach((popup) => {
                popup.style.display = "none";
            });
            // Display the corresponding popup based on index
            if (popups[index]) {
                popups[index].querySelectorAll('.child-plan-step')[0].style.display = 'block';
                popups[index].querySelector('form').reset();

                popups[index].style.display = "block";
                document.querySelector(".ti-cgol-main-cont").style.display = "none";
                popups[index].querySelector('#previousBtn').classList.add('dsp-none');

                document.querySelector('body').style.overflow = 'hidden';
            }
        });
    });
});

