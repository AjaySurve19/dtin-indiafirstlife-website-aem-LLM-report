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

// popups-js-end

//  // Function to open the specified tab
//  function openTab(tabName) {
//     const tabs = document.querySelectorAll('.tab');
//     tabs.forEach(tab => {
//         if (tab.id === tabName + 'Tab') {
//             tab.classList.add('active');
//         } else {
//             tab.classList.remove('active');
//         }
//     });

//     // Change the image of the active tab
//     const activeTab = document.querySelector('#' + tabName + 'Tab');
//     const img = activeTab.querySelector('img');
//     switch (tabName) {
//         case 'male':
//             img.src = '/content/dam/ifliwebsite/icons/male-white.svg';
//             break;
//         case 'female':
//             img.src = '/content/dam/ifliwebsite/icons/female-white.svg';
//             break;
//         case 'other':
//             img.src = '/content/dam/ifliwebsite/icons/transgender-white.svg';
//             break;
//         default:
//             break;
//     }
// }

// // Event listener for tab clicks
// document.addEventListener('DOMContentLoaded', function () {
//     const tabButtons = document.querySelectorAll('.tab');
//     tabButtons.forEach(tab => {
//         tab.addEventListener('click', function () {
//             openTab(tab.id.replace('Tab', ''));
//         });
//     });
// });

// // Function to open the specified tab
// function openTab(tabName) {
//     const tabs = document.querySelectorAll('.tab');
//     tabs.forEach(tab => {
//         if (tab.id === tabName + 'Tab') {
//             tab.classList.add('active');
//             // Change the image of the active tab
//             const img = tab.querySelector('img');
//             switch (tabName) {
//                 case 'male':
//                     img.src = '/content/dam/ifliwebsite/icons/male-white.svg';
//                     break;
//                 case 'female':
//                     img.src = '/content/dam/ifliwebsite/icons/female-white.svg';
//                     break;
//                 case 'other':
//                     img.src = '/content/dam/ifliwebsite/icons/transgender-white.svg';
//                     break;
//                 default:
//                     break;
//             }
//         } else {
//             tab.classList.remove('active');
//             // Reset the image of the inactive tabs
//             const img = tab.querySelector('img');
//             switch (tab.id.replace('Tab', '')) {
//                 case 'male':
//                     img.src = '/content/dam/ifliwebsite/icons/male-grey.svg';
//                     break;
//                 case 'female':
//                     img.src = '/content/dam/ifliwebsite/icons/female-grey.svg';
//                     break;
//                 case 'other':
//                     img.src = '/content/dam/ifliwebsite/icons/other-grey.svg';
//                     break;
//                 default:
//                     break;
//             }
//         }
//     });
// }

// // Event listener for tab clicks
// document.addEventListener('DOMContentLoaded', function () {
//     const tabButtons = document.querySelectorAll('.tab');
//     tabButtons.forEach(tab => {
//         tab.addEventListener('click', function () {
//             openTab(tab.id.replace('Tab', ''));
//         });
//     });
// });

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
          img.src = "/content/dam/ifliwebsite/icons/female-grey.svg";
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

// Set the active tab on page load
document.addEventListener("DOMContentLoaded", function () {
  openTab("male"); // Change 'male' to the desired default tab
});

// Event listener for tab clicks
const tabButtons = document.querySelectorAll(".tab");
tabButtons.forEach((tab) => {
  tab.addEventListener("click", function () {
    openTab(tab.id.replace("Tab", ""));
  });
});
