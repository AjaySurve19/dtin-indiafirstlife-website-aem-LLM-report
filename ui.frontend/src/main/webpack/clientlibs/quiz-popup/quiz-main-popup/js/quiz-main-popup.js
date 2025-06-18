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
    $("body").css("overflow","hidden");
});

function closePopups(event){
    mainPopup.css("display","none");
    startPopup.css("display","none");
    popupBackdrop.css("display","none");
    $("body").css("overflow","auto");
    if(event.currentTarget.closest(".quiz-main")){
        sessionStorage.setItem('quizPopup', 'true');
    }
}

clsoeButtons.on("click",function(event){
    closePopups(event);
});

startPopup.find(".start-btn").on("click",function(event){
    startPopup.find(".content-wrapper").css("display","none");
    startPopup.find(".countdown-wrapper").css("display","flex");
    let countdown = 4;
    let interval = setInterval(() => {
        countdown--;
        if (countdown > 1) {
            startPopup.find(".countdown-wrapper .countdown-time").text(countdown-1);
        }
        else if(countdown == 1){
            startPopup.find(".countdown-wrapper .countdown-time").text("GO");
        }
        else {
            clearInterval(interval);
            closePopups(event);
            console.log("Quiz Start");
        }}, 1000);
});