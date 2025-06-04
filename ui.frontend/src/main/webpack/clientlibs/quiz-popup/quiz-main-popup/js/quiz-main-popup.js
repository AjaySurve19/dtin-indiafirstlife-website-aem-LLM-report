var mainPopup = $(".quiz-main-popup .quiz-main");
var startPopup = $(".quiz-main-popup .quiz-start");
var popupBackdrop = $(".quiz-main-popup .quiz-backdrop");
var clsoeButtons = $(".quiz-main-popup .quiz-main__close");

if (!sessionStorage.getItem('quizPopup')) {
    if(window.innerWidth <= 767){
        mainPopup.filter(".quiz-main-mob").css("display", "flex");
        popupBackdrop.css("display", "block");
    }
    else{
        mainPopup.not(".quiz-main-mob").css("display", "flex");
    }
}

mainPopup.find(".quiz-content__button").on("click", function (e) {
    $(e.currentTarget.closest(".quiz-main")).css("display", "none");
    startPopup.css("display", "flex");
    popupBackdrop.css("display", "block");
});


clsoeButtons.on("click",function(event){
    mainPopup.css("display","none");
    startPopup.css("display","none");
    popupBackdrop.css("display","none");
    if(event.currentTarget.closest(".quiz-main")){
        sessionStorage.setItem('quizPopup', 'true');
    }
});