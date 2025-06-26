// containers stored

var quizStartPopupContainer = document.querySelector(
  ".quiz-main-popup .quiz-start"
);
var participationPromptContainer = document.querySelector(
  ".quiz-start .participation-prompt"
);
var countdownContainer = document.querySelector(
  ".quiz-start .countdown-container"
);
var quizContainer = document.querySelector(".quiz-start .quiz-container");
var resultContainer = document.querySelector(".quiz-start .result-container");
var userDetailsContainer = document.querySelector(
  ".quiz-start .user-details-container"
);
var backdropContainer = document.querySelector(".quiz-backdrop");
var thankYouContainer = document.querySelector(
  ".quiz-start .thank-you-container"
);
var confirmExitContainer = document.querySelector(
  ".quiz-start .confirm-exit-container"
);
var formFillExitContainer = document.querySelector(
  ".quiz-start .form-fill-exit-container"
);
var fillingFormContainer = document.querySelector(".quiz-start .filling-form-container")

// close icons stored differently because they all have different actions to perform and some might even have complex handle structure
var participationCloseIcon = participationPromptContainer.querySelector(
  ".close-icon__wrapper .quiz-main__close"
);
var countdownCloseIcon = countdownContainer.querySelector(
  ".close-icon__wrapper .quiz-main__close"
);
var quizCloseIcon = quizContainer.querySelector(
  ".close-icon__wrapper .quiz-main__close"
);
var resultCloseIcon = resultContainer.querySelector(
  ".close-icon__wrapper .quiz-main__close"
);
var userDetailsCloseIcon = userDetailsContainer.querySelector(
  ".close-icon__wrapper .quiz-main__close"
);

// cta actions buttons
var letsGo = document.querySelector(
  ".quiz-start-button__wrapper .right-side_container .quiz-content__button"
);

const playNowButton = document.querySelector(
  ".participation-prompt .content-wrapper .start-btn"
);

// Check if the button exists to prevent errors
if (letsGo) {
  letsGo.addEventListener("click", function (event) {
    letsGoRenderer(event);
  });
} else {
  console.warn("Let's Go button not found in the DOM.");
}

if (playNowButton) {
  playNowButton.addEventListener("click", (event) => {
    playNowButtonRenderer(event);
  });
}

if (participationCloseIcon) {
  participationCloseIcon.addEventListener("click", (event) => {
    //just close the popup and everything thats it
  });
}

if (countdownCloseIcon) {
  countdownCloseIcon.addEventListener("click", (event) => {
    //show the are you sure popup by pausing the timer of countdown
  });
}

if (quizCloseIcon) {
  quizCloseIcon.addEventListener("click", (event) => {
    //just close the popup and everything thats it
  });
}

if (resultCloseIcon) {
  resultCloseIcon.addEventListener("click", (event) => {
    //just close the popup and everything thats it
  });
}

if (userDetailsCloseIcon) {
  userDetailsCloseIcon.addEventListener("click", (event) => {
    //just close the popup and everything thats it
  });
}

//this function executes when the user click on "Play Now" button
function playNowButtonRenderer(event) {
  console.log("Start button inside participation prompt clicked!");
  participationPromptContainer.style.display = "none";
  countdownContainer.style.display = "block";
  // Hide the content wrapper and show the countdown wrapper
  const contentWrapper = document.querySelector(".content-wrapper");
  const countdownWrapper = document.querySelector(".countdown-wrapper");
  const countdownTime = document.querySelector(
    ".countdown-wrapper .countdown-time"
  );

  if (contentWrapper && countdownWrapper && countdownTime) {
    contentWrapper.style.display = "none";
    countdownWrapper.style.display = "flex";

    let countdown = 4;
    const interval = setInterval(() => {
      countdown--;
      if (countdown > 1) {
        countdownTime.textContent = countdown - 1;
      } else if (countdown === 1) {
        countdownTime.textContent = "GO";
      } else {
        clearInterval(interval);
        console.log("Quiz has been started");
        // Start your quiz logic here
        countdownContainer.style.display = "none";
        quizContainer.style.display = "block";
      }
    }, 1000);
  }
}

//this function executes when the user click on "Let's Go" button
function letsGoRenderer(event) {
  quizStartPopupContainer.style.display = "block";
  participationPromptContainer.style.display = "block";
  backdropContainer.style.display = "block";
}

//this function executes when the quiz 1 minute timing is finished
function quizTimingFinished() {
  //we will hide the quiz page so that the user can no longer play
  participationPromptContainer.style.display = "none";
  countdownContainer.style.display = "none";
  quizContainer.style.display = "none";
  resultContainer.style.display = "block";
}

//this function will show the thank you popup when the user succesfully send the user details
function thankYouPopup() {
  participationPromptContainer.style.display = "none";
  countdownContainer.style.display = "none";
  quizContainer.style.display = "none";
  resultContainer.style.display = "none";
  thankYouContainer.style.display = "block";
}

//this function will show the are you sure you want to exit popup when the user try to exit during on going quiz
function areYouSureExitPopup() {
  participationPromptContainer.style.display = "none";
  countdownContainer.style.display = "none";
  quizContainer.style.display = "none";
  resultContainer.style.display = "none";
  thankYouContainer.style.display = "none";
  confirmExitContainer.style.display = "none";
  formFillExitContainer.style.display = "none";
  fillingFormContainer.style.display = "block";

}

letsGoRenderer();
// playNowButtonRenderer();
// quizTimingFinished();
// thankYouPopup();
areYouSureExitPopup();
