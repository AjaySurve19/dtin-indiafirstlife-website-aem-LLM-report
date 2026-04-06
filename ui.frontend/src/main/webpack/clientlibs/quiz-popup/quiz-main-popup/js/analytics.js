import { ctaInteraction, quizStart, quizplaynowctaClick } from "../../../analytics/js/data-layer";

// Quiz Main Popup Buttons Analytics Start

try {
    var quizMainStartButton = document.querySelector('.quiz-main .quiz-start-button__wrapper .right-side_container .quiz-content__button');
    if (quizMainStartButton) {
        quizMainStartButton.addEventListener('click', function (e) {
            var ctaText = e.currentTarget.textContent.trim();
            var ctaTitle = e.currentTarget.closest(".quiz-main").querySelector(".quiz-mob-wrapper .quiz-content__wrapper .quiz-content__title").textContent.trim();
            var componentName = "india in a minute popup";
            var productId = '';
            quizplaynowctaClick(ctaText,ctaTitle,componentName,productId);
        });
    }
} catch (error) {
    console.error('Element not found', error);
}

// Quiz Main Popup Buttons Analytics End

// Quiz Start Buttons Analytics Start

try {
    var quizStartButton = document.querySelector('.quiz-start .participation-prompt .content-wrapper .start-btn');
    if (quizStartButton) {
        quizStartButton.addEventListener('click', function (e) {
            var ctaText = e.currentTarget.textContent.trim();
            var ctaTitle = e.currentTarget.closest(".content-wrapper").querySelector(".start-title").textContent.trim();
            var componentName = "india in a minute popup";
            var productId = '';
            quizStart(ctaText,ctaTitle,componentName,productId);
        });
    }
} catch (error) {
    console.error('Element not found', error);
}

// Quiz Start Buttons Analytics End

// Result popup Buttons Analytics Start

try{
    var resultPopUpButtons = document.querySelectorAll('.result-container .result-info-container .right__wrapper .play-again__container .play-again-btn__wrapper a');
    if(resultPopUpButtons){
        resultPopUpButtons.forEach(function(element){
            element.addEventListener('click', function(e){
                    var ctaText = e.currentTarget.textContent.trim();
                    var ctaTitle = e.currentTarget.closest(".right__wrapper").querySelector(".score-proper-info__wrapper").innerText.trim();
                    var componentName = "india in a minute popup";
                    var applicationId='';
                    var productId='';
                    ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId);
                }
            );
        });
    }
}catch(error){
    console.error('Element not found', error);
}

// Result popup Buttons Analytics End

// result Yellow card Buttons Analytics Start

try{
    var resultCardButton = document.querySelectorAll('.result-container .banner-containers .slider-container .btn__wrapper .know-more__btn');
    if(resultCardButton){
        resultCardButton.forEach(function(element){
            element.addEventListener('click', function(e){
                    var ctaText = e.currentTarget.textContent.trim();
                    var ctaTitle = e.currentTarget.closest(".banner__wrapper").querySelector(".text__wrapper .banner-title__txt").textContent.trim();
                    var componentName = "india in a minute popup";
                    var applicationId='';
                    var productId='';
                    ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId);
                }
            );
        });
    }
}catch(error){
    console.error('Element not found', error);
}

// result Yellow card Buttons Analytics End

// confirm exit Buttons Analytics Start

try{
    var confirmExitButtons = document.querySelectorAll('.quiz-start .confirm-exit-main__wrapper .exit-cta-btn__wrapper a');
    if(confirmExitButtons){
        confirmExitButtons.forEach(function(element){
            element.addEventListener('click', function(e){
                    var ctaText = e.currentTarget.textContent.trim();
                    var ctaTitle = e.currentTarget.closest(".confirm-exit-main__wrapper").querySelector(".exit-title-and-desc__wrapper .exit-title__txt").textContent.trim();
                    var componentName = "india in a minute popup";
                    var applicationId='';
                    var productId='';
                    ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId);
                }
            );
        });
    }
}catch(error){
    console.error('Element not found', error);
}

// confirm exit Buttons Analytics End