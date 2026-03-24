import { quizComplete, quizformSubmit } from "../../../analytics/js/data-layer";
import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callTokenization, sendFeedbackFormApi, sendQuizResult } from "./api";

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
const internalBackdropContainer = document.querySelector(
  ".quiz-internal-backdrop-for-confirmation"
);
const thankYouContainer = document.querySelector(
  ".quiz-start .thank-you-container"
);
const failureFeedbackContainer = document.querySelector(
  ".quiz-start .failure-feedback-container"
);
const quizCountDownUpdaterWrapper = quizContainer.querySelector(
  ".timerCountDownUpdater__wrapper"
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
const failureFeedbackCloseIcon = failureFeedbackContainer.querySelector(
  ".close-icon__wrapper .quiz-main__close"
);
const formFillExitContainerCloseIcon = formFillExitContainer.querySelector(
  ".close-icon__wrapper .quiz-main__close"
);

const confirmExitContainerCloseIcon = confirmExitContainer.querySelector(
  ".close-icon__wrapper .quiz-main__close"
);

// cta actions buttons
const quizMainPopupCloseIcon = document.querySelector(
  ".quiz-main .quiz-main-close__wrapper .quiz-main__close"
);

const tryAgainFeedbackFormSending = failureFeedbackContainer.querySelector(
  ".cta-buttons__wrapper .try-again__btn"
);

const letsGo = document.querySelector(
  ".quiz-start-button__wrapper .right-side_container .quiz-content__button"
);

const playNowButton = document.querySelector(
  ".participation-prompt .content-wrapper .start-btn"
);

const playAgainButton = resultContainer.querySelector(
  ".result-info-container .right__wrapper .play-again-btn__wrapper .play-again_btn"
);

const shareButton = resultContainer.querySelector(
  ".result-info-container .right__wrapper .play-again-btn__wrapper .share_btn"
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

const thankYouCloseIcon = thankYouContainer.querySelector(
  ".close-icon__wrapper"
);

const goBackToTheForm = formFillExitContainer.querySelector(
  ".go-back-to-the-form"
);
const yesImSureExitForm = formFillExitContainer.querySelector(".exit__btn");

const submitFeedBackFormBtn = fillingFormContainer.querySelector(
  '.form-user-input-container[data-stepperShow="3"] .form-main__wrapper .navigation-btn__wrapper .submit'
);

const feedbackradioButtons = document.querySelectorAll(
  '.radio-buttons__wrapper input[type="radio"]'
);

const feedbackInputField = document.querySelectorAll(
  '.quiz-start .filling-form-container .mcq-main__wrapper input[type="text"]'
);

const skipButtonWrapper = document.querySelector(".skip-btn-wrapper");

//timer sesssions variables
let countdownInterval = null; // to store the interval ID
let countdownValue = 4; // starting countdown number (4 seconds)
const countdownTime = document.querySelector(
  ".countdown-wrapper .countdown-time"
);

let quizCountDownInterval = null;
let quizCountDownValue = 60; //5 minutes = 300;
let totalTime = quizCountDownValue;
let quizIsPaused = false;
let quizSessionActive = false; // Flag to track if the quiz session is active
let quizAttemptedQuestions = [];
let questionsAttemptedCount = 1;
const quizCountDownTime = quizContainer.querySelector(
  ".timerCountDown__wrapper .timer-tick-tock"
);
let scoreCount = 0;
let leftScoreCount = quizContainer.querySelector(
  ".score-updater__wrapper .left-score"
);
let rightScoreCount = quizContainer.querySelector(
  ".score-updater__wrapper .right-score"
);

//api data stored in these variables
var rawData = null;
let quizJsonData = null;

const hasScrolledMap = new WeakMap();

/*
 ██████ ██      ██  ██████ ██   ██     ██      ██ ███████ ████████ ███████ ███    ██ ███████ ██████  ███████ 
██      ██      ██ ██      ██  ██      ██      ██ ██         ██    ██      ████   ██ ██      ██   ██ ██      
██      ██      ██ ██      █████       ██      ██ ███████    ██    █████   ██ ██  ██ █████   ██████  ███████ 
██      ██      ██ ██      ██  ██      ██      ██      ██    ██    ██      ██  ██ ██ ██      ██   ██      ██ 
 ██████ ███████ ██  ██████ ██   ██     ███████ ██ ███████    ██    ███████ ██   ████ ███████ ██   ██ ███████ 
*/
if (submitFeedBackFormBtn) {
  submitFeedBackFormBtn.addEventListener("click", (e) => {
    validateRadioQuestions("3");
  });
}

if (formFillExitContainerCloseIcon) {
  formFillExitContainerCloseIcon.addEventListener("click", (e) => {
    containerManagement(fillingFormContainer);
  });
}

if (failureFeedbackCloseIcon) {
  failureFeedbackCloseIcon.addEventListener("click", (e) => {
    containerManagement("closeAllPopups");
  });
}

if (quizMainPopupCloseIcon) {
  quizMainPopupCloseIcon.addEventListener("click", (e) => {
    if(e.currentTarget.classList.contains("quiz-main__close")){
      sessionStorage.setItem('ifl:mainPopupDismissed',true);
    }
    removeMainQuizPromptPopup();
  });
}

if (thankYouCloseIcon) {
  thankYouCloseIcon.addEventListener("click", (e) => {
    containerManagement(resultContainer);
    $(".quiz-start .slider-container").slick('setPosition');
  });
}

if (backBtnFormFilling) {
  backBtnFormFilling.addEventListener("click", (e) => {
    containerManagement(resultContainer);
  });
}

if (closeBtnFormFilling) {
  closeBtnFormFilling.addEventListener("click", (e) => {
    containerManagement(formFillExitContainer);
  });
}

if (yesImSureExit) {
  yesImSureExit.addEventListener("click", (e) => {
    if (quizSessionActive == true) {
      //if it is active then kindly close the session
      resetCountdown();
    }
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
    backBtnFormFilling.style.display = "flex";
  });
}

if (confirmExitContainerCloseIcon) {
  confirmExitContainerCloseIcon.addEventListener("click", (e) => {
    resumeTheQuizGame();
  });
}

if (goBackToTheGame) {
  goBackToTheGame.addEventListener("click", (e) => {
    resumeTheQuizGame();
  });
}

function resumeTheQuizGame() {
  //now resume the countdown container here
  if (quizSessionActive == true) {
    //this block means the QUIZ CONTAINER is active, so we will bring back the user to the quiz container
    resumeQuizCountdown();
    containerManagement(quizContainer);
  } else {
    containerManagement(countdownContainer);
    playNowButtonRenderer();
  }
}

// Check if the button exists to prevent errors
if (knowMore) {
  knowMore.addEventListener("click", function (event) {
    containerManagement(fillingFormContainer);
    backBtnFormFilling.style.display = "flex";
    skipButtonWrapper.style.display = "none";
    closeBtnFormFilling.style.display = "flex";
    // skipBtnProgressBarAnimamtion();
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

if (shareButton) {
  var shareMessage = shareButton.dataset.shareMessage;
  shareButton.addEventListener("click", (event) => {
    shareFunctionality(shareMessage);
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
    if (quizSessionActive == true) {
      //this block means the quiz container is active hence we will pause the timer
      pauseQuizCountdown();
    }
    containerManagement(confirmExitContainer);
  });
}

if (resultCloseIcon) {
  resultCloseIcon.addEventListener("click", (event) => {
    //just close the popup and everything thats it
    containerManagement("closeAllPopups");
  });
}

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
        // Reset countdownValue because we want fresh start next time
        countdownValue = 4;
        countdownTime.textContent = "3";

        //the main logic is here
        // console.log("The below is the JSON data we are looking for");
        console.log(quizJsonData);
        //the below will get the data according to the preferences given to some category
        const preferenceQuizData =
          takeRandomQuestionsBasedOnPreferences(quizJsonData);
        insertAllQuestionsAndOptionsIntoDOM(preferenceQuizData);

        console.log("Quiz has been started");
        containerManagement(quizContainer);
      }
    }, 1000);
  }
}

/*
███    ███ ██ ███████  ██████ 
████  ████ ██ ██      ██      
██ ████ ██ ██ ███████ ██      
██  ██  ██ ██      ██ ██      
██      ██ ██ ███████  ██████ 
*/

//this function executes when the user click on "Let's Go" button
function letsGoRenderer(event) {
  removeMainQuizPromptPopup();
  quizStartPopupContainer.style.display = "block";
  containerManagement(participationPromptContainer);
  callQuizJsonDataApi()
    .then((data) => {
      // Any logic that depends on quizJsonData goes here
      rawData = data;
      quizJsonData = rawData?.data?.quizjsonmodelList?.items?.[0]?.quizData;
    })
    .catch((error) => {
      console.error("Failed to load quiz data:", error);
      // Optionally handle error (e.g., show message to user)
    });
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
    internalBackdropContainer,
    thankYouContainer,
    failureFeedbackContainer,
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
    countdownTime.textContent = "3";
    //unlock the body
    document.body.style.overflow = "";
  } else if (
    containerToShow == thankYouContainer ||
    containerToShow == confirmExitContainer ||
    containerToShow == formFillExitContainer
  ) {
    internalBackdropContainer.style.display = "block";
    containerToShow.style.display = "block";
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

//the below function is for the gender selection tabs
const container = document.querySelector(".step1-gender .tab-contents");
const tabs = container.querySelectorAll(".tab.gender-tab");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    console.log("inside the function tab");
    console.log(tab);
    // Remove 'active' class from all tabs
    tabs.forEach((t) => t.classList.remove("selected"));
    // Add 'active' class to the clicked tab
    tab.classList.add("selected");
  });
});

//the below function is to remove the mainQuizPromptPopup itself
function removeMainQuizPromptPopup() {
  document.querySelector(
    ".quiz-main-popup .quiz-main.quiz-main-mob"
  ).style.display = "none";
}

//the below function is to share the result score it will call a library and then use it and then it will screenshot it and open up the share functionality which is by default in application
async function shareFunctionality(shareMessage) {
  // 1. Load html2canvas dynamically if not already available

  let messageShare = shareMessage ? shareMessage : 'Check out my quiz result!';

  if (typeof html2canvas === "undefined") {
    await new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src =
        "/etc.clientlibs/ifliwebsite/clientlibs/clientlib-thirdparty/clientlib-html2canvas.lc-63ca8c441f95ac883ccd0fd0e2e9e223-lc.min.js";
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  // 2. Capture and share
  const div = document.getElementById("capture-area");

  try {
    const canvas = await html2canvas(div, {
      useCORS: true,
      scrollY: -window.scrollY,
    });

    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/png")
    );
    const file = new File([blob], "quiz-result.png", { type: "image/png" });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({
        title: "Quiz Result",
        text: messageShare,
        files: [file],
      });
    } else {
      // Fallback: download
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = "quiz-result.png";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  } catch (error) {
    console.error("Error capturing or sharing screenshot:", error);
    /* alert("Something went wrong. Try again."); */
  }
}

/*
███████ ████████ ███████ ██████  ██████  ███████ ██████      
██         ██    ██      ██   ██ ██   ██ ██      ██   ██     
███████    ██    █████   ██████  ██████  █████   ██████      
     ██    ██    ██      ██      ██      ██      ██   ██     
███████    ██    ███████ ██      ██      ███████ ██   ██     
*/

//this function will tell you which stepper page is active and it will return number
function whichStepperPageIsActive() {
  const elements = document.querySelectorAll("[data-steppershow]");

  for (const el of elements) {
    const style = window.getComputedStyle(el);
    if (style.display === "block") {
      return Number(el.getAttribute("data-steppershow"));
    }
  }

  return null;
}

//stepper functionality from here
document.querySelectorAll("[data-step-index]").forEach((el) => {
  el.addEventListener("click", () => {
    const clickedIndex = parseInt(el.dataset.stepIndex);

    /*this is where we have to check if he wants to go to the next page or previous page
    if the user wants to go to the next page then we have to validate that he/she has filled the form or not
    and if the user wants to go the previous page then we will simply let he/she go
    */

    const stepperPageActiveNumber = whichStepperPageIsActive();
    console.log(clickedIndex);
    console.log(stepperPageActiveNumber);
    if (stepperPageActiveNumber > clickedIndex) {
      //this block means user want to go in previous page
      updateStep(clickedIndex);
    } else if (stepperPageActiveNumber < clickedIndex) {
      //this block means user wants to in next page
      //this is where we have to validate that the current page is filled or not properly
      masterValidater(clickedIndex);
    } else {
      //this block means user is clicking on the same page where he is
      console.log("user is clicking on the same page");
    }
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

function hideExtraMcqWrappersAndNavigation() {
  const wrappers = document.querySelectorAll(".radio-btn-questions__wrapper");

  wrappers.forEach((wrapper) => {
    const mcqWrappers = wrapper.querySelectorAll(".mcq-main__wrapper");

    mcqWrappers.forEach((div, index) => {
      if (index > 0) {
        div.style.display = "none";
      }
    });

    // Hide the next sibling navigation button wrapper
    const nextSibling = wrapper.nextElementSibling;
    if (
      nextSibling &&
      nextSibling.classList.contains("navigation-btn__wrapper")
    ) {
      nextSibling.style.display = "none";
    }
    if(resetInputScrollSet){
      resetInputScrollSet();
    }
  });
}

hideExtraMcqWrappersAndNavigation();

/*
 ██████  ██    ██ ██ ███████     ██       ██████   ██████  ██  ██████ 
██    ██ ██    ██ ██    ███      ██      ██    ██ ██       ██ ██      
██    ██ ██    ██ ██   ███       ██      ██    ██ ██   ███ ██ ██      
██ ▄▄ ██ ██    ██ ██  ███        ██      ██    ██ ██    ██ ██ ██      
 ██████   ██████  ██ ███████     ███████  ██████   ██████  ██  ██████ 
    ▀▀                                                                                                                                  
*/
// quiz popup logic starts from here
function callQuizJsonDataApi() {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "/graphql/execute.json/ifliwebsite/quizJsonGraphQL", true);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.setRequestHeader("Accept", "application/json");

    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4) {
        if (xhr.status === 200) {
          try {
            const response = JSON.parse(xhr.responseText);
            resolve(response);
          } catch (e) {
            reject(`Failed to parse JSON: ${e}`);
          }
        } else {
          reject(`HTTP Error ${xhr.status}: ${xhr.responseText}`);
        }
      }
    };

    xhr.send();
  });
}

let questionsToThrow = null;
//this function will get the data and insert those questions and options into the dom 90 questions are meant to be appended
function insertAllQuestionsAndOptionsIntoDOM(quizSelectedData) {
  questionsToThrow = sequenceOrderToInsert(quizSelectedData);

  const optionsButton = quizContainer.querySelectorAll(
    ".buttons__wrapper .answer_btn"
  );

  optionsButton.forEach((button) => {
    button.removeEventListener("click", handleAnswerClick); // Clean up old
    button.addEventListener("click", handleAnswerClick); // Add new
  });

  quizSessionStart();
  renderQuestionsIntoQuestionsWrapper(questionsToThrow);
  console.log(questionsToThrow);
}

//option click functionality click answer functionality
function handleAnswerClick(event) {
  const selectedBtn = event.target;
  const optionClicked = selectedBtn.text;

  // Check if the button has data-answer="correct" and store that in correctAnswer as well
  if (selectedBtn.getAttribute("data-answer") === "correct") {
    console.log(
      "right answer and the answer you selected was ",
      selectedBtn.text
    );
    scoreCount++;
    scoreUpdater();
  }
  console.log("this is the scoreCount ", scoreCount);

  const { question, correctAnswer } = quizQuestionCollection(selectedBtn);
  const attemptedQuestion = {
    [`question${questionsAttemptedCount}`]: question,
    [`answer${questionsAttemptedCount}`]: optionClicked,
    correctAnswer: correctAnswer,
  };
  quizAttemptedQuestions.push(attemptedQuestion);
  questionsAttemptedCount++;
  //store the quiz question and selected option and answer in an array of object
  renderQuestionsIntoQuestionsWrapper(questionsToThrow);
}

//this function will have the logic to throw in particular order as of now we will randomly throw any question so we will destructure the whole object and make it under one array
function sequenceOrderToInsert(quizSelectedData) {
  const mixedArray = [
    ...quizSelectedData.finance,
    ...quizSelectedData.Innovation_Discovery_History,
    ...quizSelectedData.Culture,
    ...quizSelectedData.General_facts_and_trending_topics,
  ];

  return mixedArray;
}

function takeRandomQuestionsBasedOnPreferences(quizJsonData) {
  // Preference percentages
  const percentageDistribution = {
    finance: 42,
    Innovation_Discovery_History: 20,
    Culture: 19,
    General_facts_and_trending_topics: 19,
  };

  const categoryKeys = {
    finance: "finance",
    idh: "Innovation_Discovery_History",
    culture: "Culture",
    gftt: "General_facts_and_trending_topics",
  };

  const result = {
    finance: [],
    Innovation_Discovery_History: [],
    Culture: [],
    General_facts_and_trending_topics: [],
  };

  // Total available questions
  const totalAvailable = Object.values(categoryKeys).reduce((sum, key) => {
    return sum + (quizJsonData[key]?.length || 0);
  }, 0);

  const totalToPick = Math.min(totalAvailable, 100); // cap at 100 or less if not enough data

  // Calculate how many to pick from each category based on percentage
  const calculatePickCount = (percent) =>
    Math.floor((percent / 100) * totalToPick);

  const pickCounts = {
    finance: calculatePickCount(percentageDistribution.finance),
    Innovation_Discovery_History: calculatePickCount(
      percentageDistribution.Innovation_Discovery_History
    ),
    Culture: calculatePickCount(percentageDistribution.Culture),
    General_facts_and_trending_topics: calculatePickCount(
      percentageDistribution.General_facts_and_trending_topics
    ),
  };

  // Due to flooring, we may fall short of totalToPick; fix that by adding extra to largest category
  const currentTotal = Object.values(pickCounts).reduce((a, b) => a + b, 0);
  const shortfall = totalToPick - currentTotal;
  if (shortfall > 0) {
    // Add shortfall to the category with the highest percentage
    const maxCategory = Object.keys(percentageDistribution).reduce((a, b) =>
      percentageDistribution[a] > percentageDistribution[b] ? a : b
    );
    pickCounts[maxCategory] += shortfall;
  }

  // Helper to randomly select `count` unique items from array
  const getRandomUniqueItems = (arr, count) => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(count, arr.length));
  };

  // Populate the result object
  result.finance = getRandomUniqueItems(
    quizJsonData[categoryKeys.finance],
    pickCounts.finance
  );
  result.Innovation_Discovery_History = getRandomUniqueItems(
    quizJsonData[categoryKeys.idh],
    pickCounts.Innovation_Discovery_History
  );
  result.Culture = getRandomUniqueItems(
    quizJsonData[categoryKeys.culture],
    pickCounts.Culture
  );
  result.General_facts_and_trending_topics = getRandomUniqueItems(
    quizJsonData[categoryKeys.gftt],
    pickCounts.General_facts_and_trending_topics
  );
  return result;
}

function quizSessionStart() {
  // console.log("the quiz session is started");
  clearInterval(quizCountDownInterval);
  quizCountDownValue = 60;
  totalTime = quizCountDownValue;
  quizIsPaused = false;
  quizSessionActive = true; // Quiz session started
  quizAttemptedQuestions = [];
  questionsAttemptedCount = 1;

  updateQuizCountdownUI(quizCountDownValue);
  startCountdown();
}

function startCountdown() {
  // console.log("the quiz countdown thing is started");
  quizCountDownInterval = setInterval(() => {
    quizCountDownValue--;

    const rotateBy = ((totalTime - quizCountDownValue) / totalTime) * 360;
    quizCountDownUpdaterWrapper.style.background = `conic-gradient(red ${rotateBy}deg, transparent 0deg)`;

    // console.log("TICK TOK, timer is still running");
    if (quizCountDownValue <= 0) {
      //quiz timer is finished here so we will reset the timer and take the user to the RESULT container
      finishedQuizCountdown();
    } else {
      updateQuizCountdownUI(quizCountDownValue);
    }
  }, 1000);
}

function finishedQuizCountdown() {
  clearInterval(quizCountDownInterval);
  //create the quiz object which will be contain all the question that the user has attempted and also send the same data as well
  quizCountDownInterval = null;
  quizSessionActive = false; // Quiz session ended
  console.log(
    "the quiz is finished and the quiz question is this ",
    quizAttemptedQuestions
  );
  quizQuestionDataApiSubmission();
}

function pauseQuizCountdown() {
  console.log("the quiz has been PAUSED");

  if (quizCountDownInterval !== null) {
    clearInterval(quizCountDownInterval);
    quizCountDownInterval = null;
    quizIsPaused = true;
    // Don't touch quizSessionActive here
  }
}

function resumeQuizCountdown() {
  console.log("the quiz session has been RESUMED");
  if (quizIsPaused && quizCountDownValue > 0) {
    quizIsPaused = false;
    startCountdown();
    // Don't touch quizSessionActive here
  }
}

//this function will not only reset the countdown but also reset all the values of quiz which is required in order to run this program
function resetCountdown() {
  console.log("the quiz IS BEING KILLED HERE");
  clearInterval(quizCountDownInterval);
  quizSessionActive = false;
  quizCountDownInterval = null;
  quizCountDownValue = 60;
  totalTime = quizCountDownValue;
  quizIsPaused = false;
  quizAttemptedQuestions = [];
  questionsAttemptedCount = 1;

  scoreReseter();
  // Don't touch quizSessionActive here
  updateQuizCountdownUI(quizCountDownValue);
}

function updateQuizCountdownUI(secondsLeft) {
  quizCountDownTime.textContent = secondsLeft.toString();
}

function renderQuestionsIntoQuestionsWrapper(questionsToThrow) {
  const mcQuizContainer = document.querySelector(".mcqQuiz__Container");
  const questionWrapper = mcQuizContainer.querySelector(".question-title");
  const answerButtons = mcQuizContainer.querySelectorAll(".answer_btn");
  // Safety check
  if (questionsToThrow.length === 0) {
    console.log(
      "no more questions to show buddy, You are Genius. give your number we will HIRE YOU."
    );
    questionWrapper.textContent = "";
    answerButtons.forEach((button) => {
      button.style.display = "none";
    });
    finishedQuizCountdown();
    return;
  }

  const randomIndex = Math.floor(Math.random() * questionsToThrow.length);
  const selectedQuestion = questionsToThrow[randomIndex];
  questionsToThrow.splice(randomIndex, 1);

  // Clear previous question content for typewriter effect
  questionWrapper.textContent = selectedQuestion.question;

  // Update options immediately
  selectedQuestion.options.forEach((optionText, index) => {
    const btn = answerButtons[index];
    btn.textContent = optionText;
    btn.removeAttribute("data-answer");

    if (optionText === selectedQuestion.answer) {
      btn.setAttribute("data-answer", "correct");
    }
  });
}

function quizReseter() {
  const mcQuizContainer = document.querySelector(".mcqQuiz__Container");
  const answerButtons = mcQuizContainer.querySelectorAll(".answer_btn");

  answerButtons.forEach((button) => {
    button.style.display = "block";
  });
}

function scoreUpdater() {
  // Convert scoreCount to string and pad it with 0 if it's a single digit
  const scoreStr = scoreCount.toString().padStart(2, "0");
  // Update the span elements with the appropriate digits
  leftScoreCount.textContent = scoreStr[0];
  rightScoreCount.textContent = scoreStr[1];
}

function scoreReseter() {
  scoreCount = 0;

  // Reset both to "0"
  leftScoreCount.textContent = "0";
  rightScoreCount.textContent = "0";
}

/*
██    ██  █████  ██      ██ ██████   █████  ████████ ██  ██████  ███    ██ 
██    ██ ██   ██ ██      ██ ██   ██ ██   ██    ██    ██ ██    ██ ████   ██ 
██    ██ ███████ ██      ██ ██   ██ ███████    ██    ██ ██    ██ ██ ██  ██ 
 ██  ██  ██   ██ ██      ██ ██   ██ ██   ██    ██    ██ ██    ██ ██  ██ ██ 
  ████   ██   ██ ███████ ██ ██████  ██   ██    ██    ██  ██████  ██   ████ 
*/

// this function is the click event listener of the radio buttons
feedbackradioButtons.forEach((radio) => {
  radio.addEventListener("click", () => {
    console.log(`Clicked a radio button baby: ${radio.value}`);

    // Step 1: Find the current .mcq-main__wrapper (the ancestor of this radio button)
    const currentMcqWrapper = radio.closest(".mcq-main__wrapper");
    const errorTxt = currentMcqWrapper.querySelector(".error-txt");
    if (errorTxt) {
      if (errorTxt.classList.contains("dsp-block")) {
        errorTxt.classList.remove("dsp-block");
      }
    }

    if (!currentMcqWrapper) return;

    // Step 2: Try to get the next .mcq-main__wrapper sibling
    let nextMcqWrapper = currentMcqWrapper.nextElementSibling;

    while (
      nextMcqWrapper &&
      !nextMcqWrapper.classList.contains("mcq-main__wrapper")
    ) {
      nextMcqWrapper = nextMcqWrapper.nextElementSibling;
    }

    if (nextMcqWrapper) {
      // Step 3: If found, show it
      nextMcqWrapper.style.display = "block";
      const errorTxt = nextMcqWrapper.querySelector(".error-txt");
      if (errorTxt) {
        if (errorTxt.classList.contains("dsp-block")) {
          errorTxt.classList.remove("dsp-block");
        }
      }
      // Scroll to it smoothly
      nextMcqWrapper.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      // Step 4: If not found, show the .navigation-btn__wrapper after .radio-btn-questions__wrapper
      const parentWrapper = currentMcqWrapper.closest(
        ".radio-btn-questions__wrapper"
      );

      if (parentWrapper) {
        let nextNavWrapper = parentWrapper.nextElementSibling;

        // Look for the next .navigation-btn__wrapper
        while (
          nextNavWrapper &&
          !nextNavWrapper.classList.contains("navigation-btn__wrapper")
        ) {
          nextNavWrapper = nextNavWrapper.nextElementSibling;
        }

        if (nextNavWrapper) {
          nextNavWrapper.style.display = "flex";
          nextNavWrapper.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  });
});

// this function is the event listener of the inputfield
feedbackInputField.forEach((inputField) => {
  hasScrolledMap.set(inputField, false);

  inputField.addEventListener("input", () => {
    const currentMcqWrapper = inputField.closest(".mcq-main__wrapper");
    if (!currentMcqWrapper) return;

    let hasScrolled = hasScrolledMap.get(inputField);

    // remove error text
    const errorTxt = currentMcqWrapper.querySelector(".error-txt");
    if (errorTxt) {
      errorTxt.classList.remove("dsp-block");
    }

    // find next mcq wrapper
    let nextMcqWrapper = currentMcqWrapper.nextElementSibling;

    while (
      nextMcqWrapper &&
      !nextMcqWrapper.classList.contains("mcq-main__wrapper")
    ) {
      nextMcqWrapper = nextMcqWrapper.nextElementSibling;
    }

    // ✅ CASE 1: next MCQ exists
    if (nextMcqWrapper && !hasScrolled && inputField.value.length > 0) {
      nextMcqWrapper.style.display = "block";

      const nextError = nextMcqWrapper.querySelector(".error-txt");
      if (nextError) {
        nextError.classList.remove("dsp-block");
      }

      requestAnimationFrame(() => {
        nextMcqWrapper.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });

      hasScrolledMap.set(inputField, true);
    } 
    // ✅ CASE 2: show navigation buttons
    else {
      const parentWrapper = currentMcqWrapper.closest(
        ".radio-btn-questions__wrapper"
      );

      if (parentWrapper) {
        let nextNavWrapper = parentWrapper.nextElementSibling;

        while (
          nextNavWrapper &&
          !nextNavWrapper.classList.contains("navigation-btn__wrapper")
        ) {
          nextNavWrapper = nextNavWrapper.nextElementSibling;
        }

        if (
          nextNavWrapper &&
          !hasScrolledMap.get(inputField) &&
          inputField.value.length > 0
        ) {
          nextNavWrapper.style.display = "flex";

          requestAnimationFrame(() => {
            nextNavWrapper.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
          });

          hasScrolledMap.set(inputField, true);
        }
      }
    }
  });
});

function resetInputScrollSet() {
  feedbackInputField.forEach((inputField) => {
    hasScrolledMap.set(inputField, false);
  });
}


/*this function is the master validator of every stepper pages call this and this function will automatically 
detect which page is that and automatically validate what it needs to */
function masterValidater(clickedIndex) {
  //detect which page is active
  const stepperPages = fillingFormContainer.querySelectorAll(
    ".form-user-input-container"
  );

  console.log(stepperPages);
  console.log("the above are the stepper pages...");
  let activePageStepIndex = null;
  stepperPages.forEach((page) => {
    // Check if inline style is set to display: block
    if (page.style.display != "none") {
      // Get the data-steppershow attribute value
      activePageStepIndex = page.getAttribute("data-steppershow");
    }
  });

  if (activePageStepIndex == "2" || activePageStepIndex == "3") {
    validateRadioQuestions(activePageStepIndex, clickedIndex);
  } else if (activePageStepIndex == "1") {
    firstPageFormValidator(clickedIndex);
  }
}

function validateRadioQuestions(activePageStepIndex, clickedIndex = null) {
  console.log(
    "validate radio question function is running ",
    activePageStepIndex,
    " clickindex is ",
    clickedIndex
  );
  let container = document.querySelector(
    `.form-user-input-container[data-stepperShow="${activePageStepIndex}"]`
  );
  const allQuestions = container.querySelectorAll(".mcq-main__wrapper");
  let allAnswered = true;

  allQuestions.forEach((wrapper) => {
    const radioButtons = wrapper.querySelectorAll('input');
    const nameSet = new Set();
    if(wrapper.dataset.inputType == 'radio'){
      // Collect all unique name attributes in this group
      radioButtons.forEach((radio) => nameSet.add(radio.name));

      let isAnyChecked = false;
      nameSet.forEach((name) => {
        if (wrapper.querySelector(`input[name="${name}"]:checked`)) {
          isAnyChecked = true;
        }
      });

      const errorTxt = wrapper.querySelector(".error-txt");

      if (!isAnyChecked) {
        allAnswered = false;
        if (errorTxt) errorTxt.classList.add("dsp-block");
      } else {
        if (errorTxt) errorTxt.classList.remove("dsp-block");
      }
    }
    else if(wrapper.dataset.inputType == 'text'){
      radioButtons.forEach(function(inp){
        const errorTxt = wrapper.querySelector(".error-txt");
        if (inp.value == '') {
          allAnswered = false;
          if (errorTxt) errorTxt.classList.add("dsp-block");
        } else {
          if (errorTxt) errorTxt.classList.remove("dsp-block");
        }
      });
    }
  });

  if (allAnswered) {
    console.log("All questions are answered.");
    if (clickedIndex == null && activePageStepIndex == "3") {
      //this block means that the user has clicked the submit button
      console.log(
        "we are on 3rd page and we will call the sumbit api buddy chirag"
      );
      //before calling the api we will make the data object to sent in api
      //call api here itself
      feedbackFormApiSubmission();
    } else {
      //then only we should proceed further.
      updateStep(clickedIndex);
    }
  }
}

//this is a pure api function to send the feedback data call it dont change it.
function feedbackFormApiSubmission() {
  callTokenization()
    .then(function (access_token) {
      sendFeedbackFormApi(access_token)
        .then(function (res) {
          //if it reaches this block that means the api send us a success response
          console.log(res);
          var res = JSON.parse(aes.decrypt(secretKey, res.response)); // will write after api success
          quizformSubmit('','','','',"india in a minute popup",'');
          formReset();
          containerManagement(thankYouContainer);
        })
        .catch(function (error) {
          tryAgainFeedbackFormSending.addEventListener(
            "click",
            feedbackFormApiSubmission,
            { once: true }
          );
          containerManagement(failureFeedbackContainer);
          console.log(error);
        });
    })
    .catch(function (error) {
      console.error(error);
    });
}

function formReset() {
  $("form").each(function () {
        this.reset();
    });

    // Reset dropdown text
    $(".selectedText").text("Select");

    // Uncheck all radios
    $("input[type='radio']").prop("checked", false);

    // Clear text inputs
    $("input[type='text']").val("");

    // Reset steps
    $(".form-user-input-container").hide();
    $(".form-user-input-container[data-steppershow='1']").show();

    // Reset all circles
    $(".progress-step-circles").each(function () {
        $(this).removeClass("active completed");
    });

    // Reset all connecting lines
    $(".progress-step-lines").each(function () {
        $(this).removeClass("completed");
    });

    // Reset step texts
    $(".progress-step__txt").each(function () {
        $(this).removeClass("active completed");
    });

    $('.progress-step-circles[data-step-index="1"]').addClass("active");
    $('.progress-step__txt[data-step-index="1"]').addClass("active");

    hideExtraMcqWrappersAndNavigation();

}

//this is a pure api function to send the quiz question data to backend so just call this function dont change anything on it.
function quizQuestionDataApiSubmission() {
  callTokenization()
    .then(function (access_token) {
      sendQuizResult(access_token)
        .then(function (res) {
          //if it reaches this block that means the api send us a success response
          console.log(res);
          var res = JSON.parse(aes.decrypt(secretKey, res.response)); // will write after api success
          console.log("the api has been send this the data of api ", res);
          let resultHeader = resultContainer.querySelectorAll(
            ".top-10__wrapper .floating-top-10__text"
          );
          let resultOneWordDesc = resultContainer.querySelector(
            ".score-proper-info__wrapper .score-proper-info-title"
          );
          let resultDesc = resultContainer.querySelector(
            ".score-proper-info__wrapper .score-proper-info-desc"
          );
          let highestScore = Number(res.highestScore);
          resultHeader.forEach((el) => {
            el.innerText = "High Score - " + highestScore;
          });
          resultOneWordDesc.innerText = res.header;
          resultDesc.innerText = res.subHeader;
          animateCalculator(scoreCount, highestScore);
          if(sessionStorage.getItem("ifl:mainPopupDismissed") == null || sessionStorage.getItem("ifl:mainPopupDismissed") == false){
            containerManagement(fillingFormContainer);
            skipButtonWrapper.style.display = "flex";
            closeBtnFormFilling.style.display = "none";
            skipBtnProgressBarAnimamtion();
          }else{
             containerManagement(resultContainer);
            skipButtonWrapper.style.display = "none";
            closeBtnFormFilling.style.display = "flex";
          }
          updateQuizCountdownUI(0);
          quizReseter();
          scoreReseter();
          $(".quiz-start .slider-container").slick('setPosition');
          quizComplete('india in a minute popup',''); /* Analytics for result page  */
          sessionStorage.setItem('ifl:mainPopupDismissed',true);
        })
        .catch(function (error) {
          console.log(error);
        });
    })
    .catch(function (error) {
      console.error(error);
    });
}

function firstPageFormValidator(clickedIndex) {
  //write the validation code here

  var form = $(".basic-details-form-fill-up__wrapper");
  console.log("the below is the form chirag");
  console.log(form);
  var formValidation = isFormValid(form);

  dropdownValidation();

  $(".dropdown_container.campaign-dropdown:visible").each(function () {
    console.log(this.classList.contains("error-active"));
    if (this.classList.contains("error-active")) {
      formValidation = false;
    }
  });

  if (form.find("input").hasClass("error-active")) {
    formValidation = false;
  }

  if (formValidation == true) {
    updateStep(clickedIndex);
  }
}

function dropdownValidation() {
  Array.from($(".dropdown_container.campaign-dropdown:visible")).forEach(
    function (ele) {
      if ($(ele).find(".selectedText").text().toLowerCase() == "select") {
        $(ele).next().addClass("dsp-block");
        $(ele).next().text("This field is required");
        $(ele).addClass("error-active");
      } else {
        $(ele).next().addClass("dsp-none");
        $(ele).next().text("");
        $(ele).removeClass("error-active");
      }
    }
  );
}

//this function will gather all the questions data in the object so that we can send it after the 1 minute gets finished and the user attempted questions will be sent.
export function gatherQuizQuestionsDataInObject() {
  let data = {
    quiz: quizAttemptedQuestions,
  };
  return data;
}

//this function will gather all the data from the feedback form and put it inside the object
export function gatherFeedbackDataInObject() {
  let basicDetails = getFormData();
  let answersOfTwo = getAnswersOfRadioButtons("2",0);
  let answersOfThree = getAnswersOfRadioButtons("3",answersOfTwo.length);
  //if you want to seprate these radio answers then you can easily seprate in future , but as of now the requirement is not there so I'm just Mixing both of them
  let bothAnswersTwoAndThreeCombined = [...answersOfTwo, ...answersOfThree];
  let formWholeData = {
    ...basicDetails,
    quiz: bothAnswersTwoAndThreeCombined,
  };
  console.log("the below data is the formcomplete data");
  console.log(formWholeData);

  //call the api here and then send the formCompleteData there

  return formWholeData;
}

//the below function will get the question and answer of all the radio buttons present in every section just pass the index number
function getAnswersOfRadioButtons(index,ansoftwoLen) {
  const radioButtonAnswerMainWrapper = document.querySelector(
    `.form-user-input-container[data-stepperShow="${index}"]`
  );
  const wrapper = radioButtonAnswerMainWrapper.querySelector(
    ".radio-btn-questions__wrapper"
  );
  const questions = wrapper.querySelectorAll(".mcq-main__wrapper");

  const results = [];
  let questionIndex = 1 + ansoftwoLen;

  questions.forEach((questionBlock) => {
    const questionTextElement = questionBlock.querySelector(".question__txt");
    const questionText = questionTextElement
      ? questionTextElement.innerText.trim()
      : `Question ${questionIndex}`;
    var selectedOption;
    if(questionBlock.dataset.inputType == 'radio'){
      selectedOption = questionBlock.querySelector(
        'input[type="radio"]:checked'
      );
    }
    else if(questionBlock.dataset.inputType == 'text'){
      selectedOption = questionBlock.querySelector(
        'input[type="text"]'
      );
    }
    if (selectedOption && questionBlock.dataset.inputType == 'radio') {
      const label = questionBlock.querySelector(
        `label[for="${selectedOption.id}"] .radio-text`
      );
      const answerText = label ? label.innerText.trim() : "Unknown Answer";

      const questionKey = `question${questionIndex}`;
      const answerKey = `answer${questionIndex}`;

      results.push({
        [questionKey]: questionText,
        [answerKey]: answerText,
      });
    }
    else if(selectedOption && questionBlock.dataset.inputType == 'text'){
      const answerText = selectedOption?.value;
      const questionKey = `question${questionIndex}`;
      const answerKey = `answer${questionIndex}`;

      results.push({
        [questionKey]: questionText,
        [answerKey]: answerText,
      });
    }

    questionIndex++;
  });

  return results;
}

//the below function will get the user details from basic details section
function getFormData() {
  const wrapper = document.querySelector(
    ".basic-details-form-fill-up__wrapper"
  );
  if (!wrapper) return null;

  const name = wrapper.querySelector("#fullname")?.value || "";
  const age = wrapper.querySelector("#age")?.value || "";

  // Gender
  const genderTab = wrapper.querySelector(".gender-tab.selected");
  const gender = genderTab ? genderTab.textContent.trim() : "";

  // State
  const stateText =
    wrapper
      .querySelector(".dropdown_container .selectedText")
      ?.textContent.trim() || "";

  return {
    name: name,
    gender: gender,
    age: age,
    state: stateText,
  };
}

//this function will keep adding all the question that the user has attempted
function quizQuestionCollection(element) {
  // Find the closest parent with class "questionAndAnswer__wrapper"
  const wrapper = element.closest(".questionAndAnswer__wrapper");

  if (!wrapper) return null;

  // Get the question text exactly as it is
  const questionText = wrapper.querySelector(".question-title")?.innerText;

  // Get the correct answer text
  const correctAnswerElement = wrapper.querySelector(
    'a[data-answer="correct"]'
  );
  const correctAnswerText = correctAnswerElement?.innerText;

  return {
    question: questionText,
    correctAnswer: correctAnswerText,
  };
}

function animateScore(percentageToIncreaseInGraph) {
  const progressArc = document.getElementById("progress-arc");
  const scoreDisplay = document.getElementById("score-number");
  const fullLength = 282.6; // Stroke length of arc (precalculated)
  console.log(
    "the percentageToIncreaseInGraph in this function is ",
    percentageToIncreaseInGraph
  );
  let current = 0;

  function step() {
    if (current <= percentageToIncreaseInGraph) {
      const offset = fullLength * (1 - current / 100);
      progressArc.style.strokeDashoffset = offset;
      // scoreDisplay.innerText = `${current}%`;
      current++;
      requestAnimationFrame(step);
    }
  }

  step();
}

function animateCalculator(userScore, highestScore) {
  var percentageToIncreaseInGraph = Math.round(
    (userScore / highestScore) * 100
  );
  animateScore(percentageToIncreaseInGraph);
  var scoreText = resultContainer.querySelector(".score-wrap #score-number");
  scoreText.innerText = userScore;
}

document.addEventListener("DOMContentLoaded", function () {
  try {
    let urlParams = new URLSearchParams(window.location.search);
    if(sessionStorage.getItem("ifl:mainPopupDismissed") == null || sessionStorage.getItem("ifl:mainPopupDismissed") == false){
      document.querySelector(".quiz-main-popup .quiz-main.quiz-main-mob") && (document.querySelector(".quiz-main-popup .quiz-main.quiz-main-mob").style.display = "block");
      document.querySelector('.quiz-main-popup.quiz-main-revamp .quiz-main.quiz-main-mob') && (document.querySelector('.quiz-main-popup.quiz-main-revamp .quiz-main.quiz-main-mob').style.display="flex");
    }
    if(urlParams.get('india-in-a-minute'))
      {
        letsGoRenderer();
    }
  } catch (error) {
    console.error("session not found : ",error);
  }
});



//SKip button progress bar aniamtion

function skipBtnProgressBarAnimamtion(){

  const skipBtn = document.querySelector(".skip-btn-wrapper");

  // start animation
  skipBtn.classList.add("start-progress");

  // enable button after 30s
  setTimeout(()=>{
      skipBtn.classList.remove("disabled");
  },30000);

}

if (skipButtonWrapper) {
  skipButtonWrapper.addEventListener("click", () => {
    if (skipButtonWrapper.classList.contains("disabled")) {
      return;
    }

    containerManagement(resultContainer);
    $(".quiz-start .slider-container").slick('setPosition');
    fillingFormContainer.style.display = "none";
  });
}