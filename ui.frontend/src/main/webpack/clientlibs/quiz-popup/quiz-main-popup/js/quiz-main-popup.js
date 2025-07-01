// containers stored
const quizStartPopupContainer = document.querySelector(
  ".quiz-main-popup .quiz-start"
);
const participationPromptContainer = document.querySelector(
  ".quiz-start .participation-prompt"
);
const countdownContainer = document.querySelector(
  ".quiz-start .countdown-container"
);
const quizContainer = document.querySelector(".quiz-start .quiz-container");
const resultContainer = document.querySelector(".quiz-start .result-container");
const backdropContainer = document.querySelector(".quiz-backdrop");
const thankYouContainer = document.querySelector(
  ".quiz-start .thank-you-container"
);
const confirmExitContainer = document.querySelector(
  ".quiz-start .confirm-exit-container"
);
const formFillExitContainer = document.querySelector(
  ".quiz-start .form-fill-exit-container"
);
const fillingFormContainer = document.querySelector(
  ".quiz-start .filling-form-container"
);

// close icons stored differently because they all have different actions to perform and some might even have complex handle structure
const participationCloseIcon = participationPromptContainer.querySelector(
  ".close-icon__wrapper .quiz-main__close"
);
const countdownCloseIcon = countdownContainer.querySelector(
  ".close-icon__wrapper .quiz-main__close"
);
const quizCloseIcon = quizContainer.querySelector(
  ".close-icon__wrapper .quiz-main__close"
);
const resultCloseIcon = resultContainer.querySelector(
  ".close-icon__wrapper .quiz-main__close"
);

// cta actions buttons
const letsGo = document.querySelector(
  ".quiz-start-button__wrapper .right-side_container .quiz-content__button"
);

const playNowButton = document.querySelector(
  ".participation-prompt .content-wrapper .start-btn"
);

const playAgainButton = resultContainer.querySelector(
  ".result-info-container .right__wrapper .play-again-btn__wrapper .play-again_btn"
);

const knowMore = resultContainer.querySelector(
  ".banner-containers .banner__wrapper .know-more__btn"
);

const goBackToTheGame = confirmExitContainer.querySelector(
  ".exit-cta-btn__wrapper .go-back-to-the-game_btn"
);

const yesImSureExit = confirmExitContainer.querySelector(
  ".exit-cta-btn__wrapper .exit__btn"
);

const backBtnFormFilling = fillingFormContainer.querySelector(
  ".back-icon__wrapper"
);

const closeBtnFormFilling = fillingFormContainer.querySelector(
  ".close-icon__wrapper"
);

const goBackToTheForm = formFillExitContainer.querySelector(
  ".go-back-to-the-form"
);
const yesImSureExitForm = formFillExitContainer.querySelector(".exit__btn");

//timer sesssions variables
let countdownInterval = null; // to store the interval ID
let countdownValue = 4; // starting countdown number (4 seconds)
const countdownTime = document.querySelector(
  ".countdown-wrapper .countdown-time"
);

//below delete only (DEVELOPMENT PURPOSE ONLY)
const answerBtn = quizContainer.querySelectorAll(
  ".buttons__wrapper .answer_btn"
);

if (backBtnFormFilling) {
  backBtnFormFilling.addEventListener("click", (e) => {
    containerManagement(formFillExitContainer);
  });
}

if (closeBtnFormFilling) {
  closeBtnFormFilling.addEventListener("click", (e) => {
    containerManagement(formFillExitContainer);
  });
}

if (yesImSureExit) {
  yesImSureExit.addEventListener("click", (e) => {
    containerManagement("closeAllPopups");
  });
}

if (yesImSureExitForm) {
  yesImSureExitForm.addEventListener("click", (e) => {
    containerManagement("closeAllPopups");
  });
}

if (goBackToTheForm) {
  goBackToTheForm.addEventListener("click", (e) => {
    containerManagement(fillingFormContainer);
  });
}

if (goBackToTheGame) {
  goBackToTheGame.addEventListener("click", (e) => {
    //now resume the countdown container here
    containerManagement(countdownContainer);
    playNowButtonRenderer();
  });
}

if (answerBtn) {
  answerBtn.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      containerManagement(resultContainer);
    });
  });
}

//above delete only (DEVELOPMENT PURPOSE ONLY)

// Check if the button exists to prevent errors
if (knowMore) {
  knowMore.addEventListener("click", function (event) {
    containerManagement(fillingFormContainer);
  });
}
if (letsGo) {
  letsGo.addEventListener("click", function (event) {
    letsGoRenderer(event);
  });
} else {
  console.warn("Let's Go button not found in the DOM.");
}

if (playAgainButton) {
  playAgainButton.addEventListener("click", (event) => {
    playNowButtonRenderer();
  });
}

if (playNowButton) {
  playNowButton.addEventListener("click", (event) => {
    playNowButtonRenderer();
  });
}

if (participationCloseIcon) {
  participationCloseIcon.addEventListener("click", (event) => {
    //just close the popup and everything thats it
    containerManagement("closeAllPopups");
  });
}

if (countdownCloseIcon) {
  countdownCloseIcon.addEventListener("click", (event) => {
    //show the are you sure popup by pausing the timer of countdown
    clearInterval(countdownInterval); // Pause timer
    containerManagement(confirmExitContainer);
  });
}

if (quizCloseIcon) {
  quizCloseIcon.addEventListener("click", (event) => {
    //just close the popup and everything thats it
    //pause the timer
    containerManagement(confirmExitContainer);
  });
}

if (resultCloseIcon) {
  resultCloseIcon.addEventListener("click", (event) => {
    //just close the popup and everything thats it
    containerManagement("closeAllPopups");
  });
}

//this function executes when the user click on "Play Now" button
// function playNowButtonRenderer() {
//   console.log("Start button inside participation prompt clicked!");
//   containerManagement(countdownContainer);
//   // Hide the content wrapper and show the countdown wrapper
//   const contentWrapper = document.querySelector(".content-wrapper");
//   const countdownWrapper = document.querySelector(".countdown-wrapper");
//   const countdownTime = document.querySelector(
//     ".countdown-wrapper .countdown-time"
//   );

//   if (contentWrapper && countdownWrapper && countdownTime) {
//     contentWrapper.style.display = "none";
//     countdownWrapper.style.display = "flex";

//     let countdown = 4;
//     const interval = setInterval(() => {
//       countdown--;
//       if (countdown > 1) {
//         countdownTime.textContent = countdown - 1;
//       } else if (countdown === 1) {
//         countdownTime.textContent = "GO";
//       } else {
//         clearInterval(interval);
//         console.log("Quiz has been started");
//         // Start your quiz logic here
//         containerManagement(quizContainer);
//       }
//     }, 1000);
//   }
// }
function playNowButtonRenderer() {
  console.log("Start button inside participation prompt clicked!");
  containerManagement(countdownContainer);
  const countdownWrapper = document.querySelector(".countdown-wrapper");

  if (countdownWrapper && countdownTime) {
    countdownWrapper.style.display = "flex";

    // Clear any existing interval so we don't get duplicates
    clearInterval(countdownInterval);

    // Start countdown using the current countdownValue
    countdownInterval = setInterval(() => {
      countdownValue--;
      if (countdownValue > 1) {
        countdownTime.textContent = countdownValue - 1;
      } else if (countdownValue === 1) {
        countdownTime.textContent = "GO";
      } else {
        clearInterval(countdownInterval);
        console.log("Quiz has been started");
        containerManagement(quizContainer);

        // Reset countdownValue if you want fresh start next time
        countdownValue = 4;
        countdownTime.textContent = "3";
      }
    }, 1000);
  }
}

//this function executes when the user click on "Let's Go" button
function letsGoRenderer(event) {
  quizStartPopupContainer.style.display = "block";
  containerManagement(participationPromptContainer);
}

//this function executes when the quiz 1 minute timing is finished
function quizTimingFinished() {
  //we will hide the quiz page so that the user can no longer play
  containerManagement(resultContainer);
}

//this function will show the thank you popup when the user succesfully send the user details
function thankYouPopup() {
  containerManagement(thankYouContainer);
}

//this function will show the container which the user will pass on param
function containerManagement(containerToShow = "closeAllPopups") {
  // List all containers
  var containers = [
    // quizStartPopupContainer,
    participationPromptContainer,
    countdownContainer,
    quizContainer,
    resultContainer,
    backdropContainer,
    thankYouContainer,
    confirmExitContainer,
    formFillExitContainer,
    fillingFormContainer,
  ];

  if (containerToShow == "closeAllPopups") {
    //this means the user wants to close everything and get back to the website
    // Loop through all containers
    containers.forEach(function (container) {
      container.style.display = "none";
    });
    backdropContainer.style.display = "none";
    quizStartPopupContainer.style.display = "none";

    //reseting all the timers
    countdownInterval = null; // to store the interval ID
    countdownValue = 4; // starting countdown number (4 seconds);

    //unlock the body
    document.body.style.overflow = "";
  } else {
    // Loop through all containers
    quizStartPopupContainer.style.display = "block";
    containers.forEach(function (container) {
      if (container === containerToShow) {
        container.style.display = "block";
      } else {
        container.style.display = "none";
      }
    });

    backdropContainer.style.display = "block";
    document.body.style.overflow = "hidden";
  }
}

// letsGoRenderer();
// playNowButtonRenderer();
// quizTimingFinished();
// thankYouPopup();
// areYouSureExitPopup();

// containerManagement(fillingFormContainer);

//stepper functionality from here
document.querySelectorAll("[data-step-index]").forEach((el) => {
  el.addEventListener("click", () => {
    const clickedIndex = parseInt(el.dataset.stepIndex);
    updateStep(clickedIndex);
  });
});

// Utility function to update progress step UI
function updateStep(targetIndex) {
  const allSteps = document.querySelectorAll("[data-step-index]");

  // Check if target index exists
  const exists = Array.from(allSteps).some(
    (el) => parseInt(el.dataset.stepIndex) === targetIndex
  );
  if (!exists) {
    console.error(`Step index ${targetIndex} not found`);
    return;
  }

  // Remove 'active' from all with current index and mark as 'completed' if we're going forward
  allSteps.forEach((el) => {
    const index = parseInt(el.dataset.stepIndex);
    if (el.classList.contains("active")) {
      el.classList.remove("active");
      var elementToShow = document.querySelector(
        `.form-user-input-container[data-stepperShow="${index}"]`
      );
      elementToShow.style.display = "none";
      if (index < targetIndex) {
        el.classList.add("completed");
        console.log(targetIndex);
        console.log(index);
        if (
          el.nextElementSibling &&
          el.nextElementSibling.classList.contains("progress-step-lines")
        ) {
          el.nextElementSibling.classList.add("completed");
        }
      }
    }
    if (index === targetIndex) {
      el.classList.add("active");
      //search the container as well here
      var elementToShow = document.querySelector(
        `.form-user-input-container[data-stepperShow="${index}"]`
      );
      elementToShow.style.display = "block";
    }
  });
}

//the below function is for the gender selection tabs

const container = document.querySelector(".step1-gender .tab-contents");
const tabs = container.querySelectorAll(".tab.gender-tab");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    console.log('inside the function tab')
    console.log(tab);
    // Remove 'active' class from all tabs
    tabs.forEach((t) => t.classList.remove("selected"));
    // Add 'active' class to the clicked tab
    tab.classList.add("selected");
  });
});
