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

// gender-section-js-start

document.addEventListener('DOMContentLoaded', function () {
    handleTabClicks('.option1 .tab');
    handleTabClicks('.option2 .tab');
});

function handleTabClicks(selector) {
    const tabs = document.querySelectorAll(selector);

    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            tabs.forEach(t => {
                t.classList.remove('active');
                t.querySelector('.img-white').style.display = 'none';
                t.querySelector('.img-gray').style.display = 'inline';
            });
            tab.classList.add('active');
            tab.querySelector('.img-white').style.display = 'inline';
            tab.querySelector('.img-gray').style.display = 'none';
        });
    });
}

// gender-section-js-end


// yes-no-tab-section-js-start

 // Function to handle tab click event
 function handleChosenBtnClick(chosenBtnId) {
    const chosenBtns = document.querySelectorAll('.chosenBtn');
    chosenBtns.forEach(btn => {
        if (btn.id === chosenBtnId) {
            btn.classList.add('active'); // Activate the clicked tab
        } else {
            btn.classList.remove('active'); // Deactivate other tabs
        }
    });
}

// Add event listeners to chosen buttons
document.addEventListener('DOMContentLoaded', function() {
    const chosenBtns = document.querySelectorAll('.chosenBtn');
    chosenBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            handleChosenBtnClick(btn.id);
        });
    });
    dobCalenderInitialization();
});

// yes-no-tab-section-js-end


/* DOB calender Initialization */
function dobCalenderInitialization() {
    var currentDate = new Date();
    var calInputs = document.querySelectorAll(".cal-inp");

    calInputs.forEach(function(calInput) {
        var airDatepicker = new AirDatepicker(calInput, {
            position: function ({ $datepicker, $target, $pointer, done }) {
                let popper = Popper.createPopper($target, $datepicker, {
                    placement: "bottom",
                    modifiers: [
                        {
                            name: "flip",
                            options: {
                                padding: {
                                    top: 10,
                                },
                                "z-index": 200,
                            },
                        },
                        {
                            name: "offset",
                            options: {
                                offset: [0, 10],
                            },
                        },
                        {
                            name: "arrow",
                            options: {
                                element: $pointer,
                            },
                        },
                    ],
                });

                return function completeHide() {
                    popper.destroy();
                    done();
                };
            },
            onSelect: function ({ date, formattedDate, datepicker }) {
                var calendarInput = calInput.closest(".calender-wrapper").querySelector("input");
                if (calendarInput.classList.contains("error-active")) {
                    calendarInput.classList.remove("error-active");
                    calInput.closest(".calender-wrapper").querySelector("span").innerHTML = "";
                }
            },
            autoClose: true,
            locale: {
                days: [
                    "Sunday",
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday",
                ],
                daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
                daysMin: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
                months: [
                    "January",
                    "February",
                    "March",
                    "April",
                    "May",
                    "June",
                    "July",
                    "August",
                    "September",
                    "October",
                    "November",
                    "December",
                ],
                monthsShort: [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun",
                    "Jul",
                    "Aug",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec",
                ],
                dateFormat: "dd/MM/yyyy",
                timeFormat: "hh:mm aa",
                firstDay: 0,
            },
            maxDate: currentDate,
        });

        airDatepicker.init();
    });
}

