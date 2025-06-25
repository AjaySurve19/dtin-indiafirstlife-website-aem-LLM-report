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

// letsGoRenderer();
// playNowButtonRenderer();