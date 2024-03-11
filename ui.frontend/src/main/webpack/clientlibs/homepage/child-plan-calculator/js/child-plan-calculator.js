// Function to initialize popups
function initializePopup(popupId, openBtnId, closeBtnId) {
    const popup = document.getElementById(popupId);
    const openBtn = document.getElementById(openBtnId);
    const closeBtn = document.getElementById(closeBtnId);

    openBtn.addEventListener("click", () => popup.style.display = "block");
    closeBtn.addEventListener("click", () => popup.style.display = "none");

    window.addEventListener("click", (event) => {
        if (event.target === popup) {
            popup.style.display = "none";
        }
    });
}

// Function to handle input-close buttons
function handleInputCloseButtons() {
    const inputs = document.querySelectorAll(".child-plan-input");
    inputs.forEach((input) => {
        const closeBtn = input.nextElementSibling;
        input.addEventListener("input", () => closeBtn.style.display = input.value.trim() !== "" ? "block" : "none");
        closeBtn.addEventListener("click", () => {
            input.value = "";
            closeBtn.style.display = "none";
        });
    });
}

// Function to handle popups
function handlePopups() {
    const popups = document.querySelectorAll(".child-plan-step");
    let currentPopupIndex = 0;

    function showPopup(index) {
        popups.forEach((popup, i) => popup.style.display = i === index ? "block" : "none");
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

    document.getElementById("continueBtn").addEventListener("click", (e) => {
        e.preventDefault();
        nextPopup();
    });

    document.getElementById("previousBtn").addEventListener("click", (e) => {
        e.preventDefault();
        previousPopup();
    });
}

// Function to handle gender section tab clicks
function handleGenderTabClicks() {
    function handleTabClicks(selector) {
        const tabs = document.querySelectorAll(selector);

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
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

    handleTabClicks('.option1 .tab');
    handleTabClicks('.option2 .tab');
}

// Function to handle yes-no tab section
function handleYesNoTabSection() {
    // Function to handle tab click event
    function handleChosenBtnClick(chosenBtnId) {
        const chosenBtns = document.querySelectorAll('.chosenBtn');
        chosenBtns.forEach(btn => {
            if (btn.id === chosenBtnId) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    // Add event listeners to chosen buttons
    const chosenBtns = document.querySelectorAll('.chosenBtn');
    chosenBtns.forEach(btn => {
        btn.addEventListener('click', () => handleChosenBtnClick(btn.id));
    });
}

// Initialize functions on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    initializePopup("popup", "openPopupBtn", "closePopupBtn");
    handleInputCloseButtons();
    handlePopups();
    handleGenderTabClicks();
    handleYesNoTabSection();
    dobCalenderInitialization();
});

/* DOB calender Initialization */
function dobCalenderInitialization() {
    const currentDate = new Date();
    const calInputs = document.querySelectorAll(".cal-inp");

    calInputs.forEach(function (calInput) {
        const airDatepicker = new AirDatepicker(calInput, {
            position: ({ $datepicker, $target, $pointer, done }) => {
                let popper = Popper.createPopper($target, $datepicker, {
                    placement: "bottom",
                    modifiers: [
                        { name: "flip", options: { padding: { top: 10 }, "z-index": 200 } },
                        { name: "offset", options: { offset: [0, 10] } },
                        { name: "arrow", options: { element: $pointer } }
                    ]
                });
                return () => {
                    popper.destroy();
                    done();
                };
            },
            onSelect: ({ date, formattedDate, datepicker }) => {
                const calendarInput = calInput.closest(".calender-wrapper").querySelector("input");
                if (calendarInput.classList.contains("error-active")) {
                    calendarInput.classList.remove("error-active");
                    calInput.closest(".calender-wrapper").querySelector("span").innerHTML = "";
                }
            },
            autoClose: true,
            locale: {
                days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
                daysMin: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
                months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
                monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                dateFormat: "dd/MM/yyyy",
                timeFormat: "hh:mm aa",
                firstDay: 0
            },
            maxDate: currentDate
        });

        airDatepicker.init();
    });
}
/* DOB calender Initialization */
