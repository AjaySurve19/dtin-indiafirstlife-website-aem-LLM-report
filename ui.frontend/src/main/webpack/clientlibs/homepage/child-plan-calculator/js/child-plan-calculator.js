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

// popup2-js-start

const continueBtn1 = document.getElementById("continueBtn1");
const previousBtn2 = document.getElementById("previousBtn2");
const continueBtn2 = document.getElementById("continueBtn2");

const step1 = document.querySelector(".popup1");
const step2 = document.querySelector(".popup2");
continueBtn1.addEventListener("click", function (event) {
  event.preventDefault();
  step1.style.display = "none";
  step2.style.display = "block";
});
previousBtn2.addEventListener("click", function (event) {
  event.preventDefault();
  step2.style.display = "none";
  step1.style.display = "block";
});

// popup2-js-end

//  popup3-js-start

// function setupPopupNavigation() {
//   const continueBtnStep1 = document.getElementById("continueBtnStep1");
//   const previousBtnStep2 = document.getElementById("previousBtnStep2");
//   const continueBtnStep2 = document.getElementById("continueBtnStep2");

//   const step1 = document.querySelector(".popup-step3");
//   const step2 = document.querySelector(".popup-step2");

//   continueBtnStep1.addEventListener("click", function (event) {
//     event.preventDefault();
//     step1.style.display = "none";
//     step2.style.display = "block";
//   });

//   previousBtnStep2.addEventListener("click", function (event) {
//     event.preventDefault();
//     step2.style.display = "none";
//     step1.style.display = "block";
//   });
// }

// setupPopupNavigation();

// male-female-js-start
// function openTab(tabName) {
//   const tabs = document.querySelectorAll(".tab");
//   tabs.forEach((tab) => tab.classList.remove("active"));
//   document.getElementById(tabName + "Tab").classList.add("active");
// }
// document.addEventListener("click", function (event) {
//   const target = event.target;
//   if (target.classList.contains("tab")) {
//     const tabName = target.id.replace("Tab", "");
//     openTab(tabName);
//   }
// });



     // Function to open the specified tab
     function openTab(tabName) {
        const tabs = document.querySelectorAll('.tab');
        tabs.forEach(tab => {
            if (tab.id === tabName + 'Tab') {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });

        // Change the image of the active tab
        const activeTab = document.querySelector('#' + tabName + 'Tab');
        const imgSrc = './' + tabName + '.svg';
        activeTab.querySelector('img').src = imgSrc;
    }

    // Event listener for tab clicks
    document.addEventListener('DOMContentLoaded', function() {
        const tabButtons = document.querySelectorAll('.tab');
        tabButtons.forEach(tab => {
            tab.addEventListener('click', function () {
                openTab(tab.id.replace('Tab', ''));
            });
        });
    });