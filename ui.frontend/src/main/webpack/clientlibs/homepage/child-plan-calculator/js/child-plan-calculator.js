// open-close-popup

function initializePopup(popupId, openBtnId, closeBtnId) {
  var popup = document.getElementById(popupId);
  var openBtn = document.getElementById(openBtnId);
  var closeBtn = document.getElementById(closeBtnId);

  openBtn.addEventListener("click", function () {
    popup.style.display = "block";
  });

  closeBtn.addEventListener("click", function () {
    popup.style.display = "none";
  });

  window.addEventListener("click", function (event) {
    if (event.target == popup) {
      popup.style.display = "none";
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  initializePopup("popup", "openPopupBtn", "closePopupBtn");
});

// open-close-popup-end

// input-close-btn-start

const inputs = document.querySelectorAll(".child-plan-input");
inputs.forEach((input) => {
  const closeBtn = input.nextElementSibling;
  input.addEventListener("input", function () {
    closeBtn.style.display = input.value.trim() !== "" ? "block" : "none";
  });
  closeBtn.addEventListener("click", function () {
    input.value = "";
    closeBtn.style.display = "none";
  });
});

// input-close-btn-end

// popups-js-start
document.addEventListener("DOMContentLoaded", function () {
  const popups = document.querySelectorAll(".child-plan-step");
  let currentPopupIndex = 0;

  function showPopup(index) {
    popups.forEach((popup, i) => {
      if (i === index) {
        popup.style.display = "block";
      } else {
        popup.style.display = "none";
      }
    });
  }

  function nextPopup() {
    if (currentPopupIndex < popups.length - 1) {
      currentPopupIndex++;
      showPopup(currentPopupIndex);
    }
  }

  function previousPopup() {
    if (currentPopupIndex > 0) {
      currentPopupIndex--;
      showPopup(currentPopupIndex);
    }
  }

  document
    .getElementById("continueBtn")
    .addEventListener("click", function (e) {
      e.preventDefault();
      nextPopup();
    });

  document
    .getElementById("previousBtn")
    .addEventListener("click", function (e) {
      e.preventDefault();
      previousPopup();
    });
});

// yes-no-tab-js-start

function handleChosenBtnClick(chosenBtnId) {
  const chosenBtns = document.querySelectorAll(".chosenBtn");
  chosenBtns.forEach((btn) => {
    if (btn.id === chosenBtnId) {
      btn.classList.add("active"); 
    } else {
      btn.classList.remove("active");
    }
  });
}
// yes-no-tab-js-end

// Add event listeners to chosen buttons
document.addEventListener("DOMContentLoaded", function () {
  const chosenBtns = document.querySelectorAll(".chosenBtn");
  chosenBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      handleChosenBtnClick(btn.id);
    });
  });
});

// Function to open the specified tab
function openTab(tabName) {
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    if (tab.id === tabName + "Tab") {
      tab.classList.add("active");
      // Change the image of the active tab
      const img = tab.querySelector("img");
      switch (tabName) {
        case "male":
          img.src = "/content/dam/ifliwebsite/icons/male-white.svg";
          break;
        case "female":
          img.src = "/content/dam/ifliwebsite/icons/female-white.svg";
          break;
        case "other":
          img.src = "/content/dam/ifliwebsite/icons/transgender-white.svg";
          break;
        default:
          break;
      }
    } else {
      tab.classList.remove("active");
      // Reset the image of the inactive tabs
      const img = tab.querySelector("img");
      switch (tab.id.replace("Tab", "")) {
        case "male":
          img.src = "/content/dam/ifliwebsite/icons/male-grey.svg";
          break;
        case "female":
          img.src = "/content/dam/ifliwebsite/icons/female-gery.svg";
          break;
        case "other":
          img.src = "/content/dam/ifliwebsite/icons/other-grey.svg";
          break;
        default:
          break;
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  openTab("male");
});

const tabButtons = document.querySelectorAll(".tab");
tabButtons.forEach((tab) => {
  tab.addEventListener("click", function () {
    openTab(tab.id.replace("Tab", ""));
  });
});

// second-gender-form-start-js

function openCustomTab(tabName) {
  const customTabs = document.querySelectorAll(".custom-tab");
  customTabs.forEach((customTab) => {
    if (customTab.id === tabName + "CustomTab") {
      customTab.classList.add("active");
      const img = customTab.querySelector("img");
      switch (tabName) {
        case "male":
          img.src = "/content/dam/ifliwebsite/icons/male-white.svg";
          break;
        case "female":
          img.src = "/content/dam/ifliwebsite/icons/female-white.svg";
          break;
        case "other":
          img.src = "/content/dam/ifliwebsite/icons/transgender-white.svg";
          break;
        default:
          break;
      }
    } else {
      customTab.classList.remove("active");
      const img = customTab.querySelector("img");
      const inactiveTabName = customTab.id.replace("CustomTab", "");
      img.src = `/content/dam/ifliwebsite/icons/${inactiveTabName}-grey.svg`;
    }
  });
}

document.addEventListener("DOMContentLoaded", function () {
  openCustomTab("male");
});

const customTabButtons = document.querySelectorAll(".custom-tab");
customTabButtons.forEach((customTab) => {
  customTab.addEventListener("click", function () {
    const tabName = customTab.id.replace("CustomTab", "");
    openCustomTab(tabName);
  });
});

// second-gender-form-end-js

$(".chid-plan-calc-slick").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: false,
    dots: false,
    arrows: true,
    responsive: [
        {
          breakpoint: 767,
          settings: {
            arrows:false,
            dots: true
          }
        }]

});
