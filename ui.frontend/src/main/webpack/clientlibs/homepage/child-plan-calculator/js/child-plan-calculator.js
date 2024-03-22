import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callTokenization, callGetLeadCreationApi } from "./api";

// Function to handle input-close buttons
function handleInputCloseButtons() {
    const inputs = document.querySelectorAll(".child-plan-input");
    if (inputs.length > 0) {
        inputs.forEach((input) => {
            const closeBtn = input.nextElementSibling;
            input.addEventListener(
                "input",
                () =>
                (closeBtn.style.display =
                    input.value.trim() !== "" ? "block" : "none")
            );
            closeBtn.addEventListener("click", () => {
                input.value = "";
                closeBtn.style.display = "none";
            });
        });
    }
}

// Function to handle popups
// function handlePopups() {
//     const popups = document.querySelectorAll(".child-plan-step");

//         let currentPopupIndex = 0;
//         function showPopup(index) {
//             popups.forEach(
//                 (popup, i) => (popup.style.display = i === index ? "block" : "none")
//             );
//         }

//         function nextPopup() {
//             if (currentPopupIndex < popups.length - 1) {
//                 currentPopupIndex++;
//                 showPopup(currentPopupIndex);
//             }
//         }

//         function previousPopup() {
//             if (currentPopupIndex > 0) {
//                 currentPopupIndex--;
//                 showPopup(currentPopupIndex);
//             }
//         }

//         document.getElementById("continueBtn").addEventListener("click", (e) => {
//             e.preventDefault();
//             nextPopup();
//         });

//         document.getElementById("previousBtn").addEventListener("click", (e) => {
//             e.preventDefault();
//             previousPopup();
//         });

// }

const chidPlanSections = document.querySelectorAll(".chid-plan-section");
let cookieObj = {};

chidPlanSections.forEach((section) => {
    const childPlanSteps = section.querySelectorAll(".child-plan-step");

    let currentPopupIndex = 0;

    const popups = Array.from(childPlanSteps);

    function showPopup(index) {
        popups.forEach(
            (popup, i) => (popup.style.display = i === index ? "block" : "none")
        );
        if (index == 0) {
            $("#previousBtn").addClass('dsp-none');
        } else {
            $("#previousBtn").removeClass('dsp-none');
        }
    }

    function nextPopup(e) {
        $('#previousBtn').removeClass('dsp-none');
        if (currentPopupIndex < popups.length - 1) {
            var input = popups[currentPopupIndex].querySelectorAll('input');

            if (input.length > 0) {

                input.forEach(function (inputEle) {
                    if (inputEle && inputEle.type == 'text') {
                        var inputName = inputEle.name;
                        var inputValue = inputEle.value;

                        // Check if the input has a value
                        if (inputValue.trim() !== "") {
                            // Store the input value in the object with its key name
                            cookieObj[inputName] = inputValue;
                        }
                    } else if (inputEle && inputEle.type == 'radio') {
                        var inputName = inputEle.name;
                        var inputValue = inputEle.parentElement.textContent.trim();

                        // Check if the input has a value
                        if (inputValue.trim() !== "") {
                            // Store the input value in the object with its key name
                            cookieObj[inputName] = inputValue;
                        }
                    }
                })

            } else {
                if ($('.tab.custom-tab:visible').hasClass('active')) {
                    var inputName = 'gender';
                    var inputValue = $('.tab.custom-tab.active:visible').find('.gender-text').text().trim();

                    // Check if the input has a value
                    if (inputValue.trim() !== "") {
                        // Store the input value in the object with its key name
                        cookieObj[inputName] = inputValue;
                    }
                }
                else if ($('.tab-content .chosenBtn:visible').hasClass('active')) {
                    var inputName = 'invest in a market linked plan?';
                    var inputValue = $('.tab-content .chosenBtn.active:visible').text().trim();

                    // Check if the input has a value
                    if (inputValue.trim() !== "") {
                        // Store the input value in the object with its key name
                        cookieObj[inputName] = inputValue;
                    }
                } else if ($('.tab-content .gender-tab:visible').hasClass('active')) {
                    var inputName = 'gender';
                    var inputValue = $('.tab-content .gender-tab.active:visible').text().trim();

                    // Check if the input has a value
                    if (inputValue.trim() !== "") {
                        // Store the input value in the object with its key name
                        cookieObj[inputName] = inputValue;
                    }
                }
            }


            currentPopupIndex++;
            showPopup(currentPopupIndex);
        }
        else {

            var input = popups[currentPopupIndex].querySelectorAll('input');

            input.forEach(function (inputEle) {
                if (inputEle && inputEle.type == 'text') {
                    var inputName = inputEle.name;
                    var inputValue = inputEle.value;

                    // Check if the input has a value
                    if (inputValue.trim() !== "") {
                        // Store the input value in the object with its key name
                        cookieObj[inputName] = inputValue;
                    }
                }
            })

            if ($('.tab-content .chosenBtn:visible').hasClass('active')) {
                var inputName = 'invest';
                var inputValue = $('.tab-content .chosenBtn.active:visible').text().trim();

                // Check if the input has a value
                if (inputValue.trim() !== "") {
                    // Store the input value in the object with its key name
                    cookieObj[inputName] = inputValue;
                }
            }

            if ($('.tab-content .gender-tab:visible').hasClass('active')) {
                var inputName = 'thereGender';
                var inputValue = $('.tab-content .gender-tab.active:visible').text().trim();

                // Check if the input has a value
                if (inputValue.trim() !== "") {
                    // Store the input value in the object with its key name
                    cookieObj[inputName] = inputValue;
                }
            }

            let objString = JSON.stringify(cookieObj);

            localStorage.setItem('cookieObj', objString);

            document.cookie = "*.indiafirst.com=" + encodeURIComponent(objString) + "; domain=*." +
                location.hostname.split('.').reverse()[1] + "." +
                location.hostname.split('.').reverse()[0] + "; path=/"

            callTokenization().then(function (access_token) {

                callGetLeadCreationApi(access_token).then(function (res) {
                    console.log(res);

                    var elememt = "";
                    if (e.currentTarget != null) {
                        elememt = e.currentTarget;
                    } else { 
                        elememt = e.target;
                    }
                    elememt.parentElement.previousElementSibling.querySelectorAll(".tab-content .chosenBtn.active").forEach(function (inputEle) {
                        let redirectionLink = inputEle.getAttribute("data-redirect");
                        if (redirectionLink != "" && redirectionLink !== undefined) {
                            location.href = redirectionLink;
                        }
                    })
                }).catch(function (error) {
                    console.log(error);
                })

            }).catch(function (error) {
                console.error(error);
            })

        }
    }

    function previousPopup() {
        if (currentPopupIndex > 0) {
            currentPopupIndex--;
            showPopup(currentPopupIndex);
        }
    }

    const continueBtn = section.querySelector("#continueBtn");
    const previousBtn = section.querySelector("#previousBtn");

    if (continueBtn && previousBtn) {
        continueBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            var form = $('.child-plan-form:visible');
            var formvaldation = isFormValid(form);
            if (formvaldation) {
               
                if ($('.child-plan-form:visible').closest(".chid-plan-section")[0].querySelector('#previousBtn').classList.contains("dsp-none")) {
                    $('.child-plan-form:visible').closest(".chid-plan-section")[0].querySelector('#previousBtn').classList.remove("dsp-none")
                    $('.child-plan-form:visible').closest(".chid-plan-section")[0].querySelector('#previousBtn').classList.add("dsp-block")
                }
               
               
                nextPopup(e);
                $('span.name').text(cookieObj.childsName ? cookieObj.childsName : cookieObj.yourName);
                document.querySelectorAll(".namelabel").forEach((popup) => { 
                    var childsname = popup.innerHTML;
                    childsname=childsname.replace("&lt;&lt;child&gt;&gt;", (cookieObj.childsName ? cookieObj.childsName : cookieObj.yourName));
                    popup.innerHTML = childsname;
                })
                document.querySelectorAll(".child-plan-heading").forEach((popup) => { 
                    var childsname = popup.innerHTML;
                    childsname=childsname.replace("&lt;&lt;child&gt;&gt;", (cookieObj.childsName ? cookieObj.childsName : cookieObj.yourName));
                    popup.innerHTML = childsname;
                })
            }
        });

        previousBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            previousPopup();
        });
    }
});

// Function to handle gender section tab clicks
function handleGenderTabClicks() {
    function handleTabClicks(selector) {
        const tabs = document.querySelectorAll(selector);
        if (tabs.length > 0) {
            tabs.forEach((tab) => {
                tab.addEventListener("click", () => {
                    tabs.forEach((t) => {
                        t.classList.remove("active");
                        t.querySelector(".img-white").style.display = "none";
                        t.querySelector(".img-gray").style.display = "inline";
                    });
                    tab.classList.add("active");
                    tab.querySelector(".img-white").style.display = "inline";
                    tab.querySelector(".img-gray").style.display = "none";
                });
            });
        }
    }

    handleTabClicks(".option1 .tab");
    handleTabClicks(".option2 .tab");
}

// Function to handle yes-no tab section
function handleYesNoTabSection() {
    // Function to handle tab click event
    function handleChosenBtnClick(chosenBtnId,event) {
      
            const chosenBtns = event.currentTarget.parentElement.querySelectorAll(".chosenBtn");
            if (chosenBtns.length > 0) {
                chosenBtns.forEach((btn) => {
                    if (btn.id === chosenBtnId) {
                        btn.classList.add("active");
                    } else {
                        btn.classList.remove("active");
                    }
                });
            }
    }

    // Add event listeners to chosen buttons
    const chosenBtns = document.querySelectorAll(".chosenBtn");

    chosenBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => handleChosenBtnClick(btn.id,e));
    });
}

// Initialize functions on DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
    //   initializePopup("popup","closePopupBtn");
    handleInputCloseButtons();
    // handlePopups();
    handleGenderTabClicks();
    handleYesNoTabSection();
    dobCalenderInitialization();
});

/* DOB calender Initialization */
function dobCalenderInitialization() {
    const currentDate = new Date();
    const calInputs = document.querySelectorAll(".cal-inp");
    if (calInputs.length > 0) {
        calInputs.forEach(function (calInput) {
            const airDatepicker = new AirDatepicker(calInput, {
                position: ({ $datepicker, $target, $pointer, done }) => {
                    let popper = Popper.createPopper($target, $datepicker, {
                        placement: "bottom",
                        modifiers: [
                            {
                                name: "flip",
                                options: { padding: { top: 10 }, "z-index": 200 },
                            },
                            { name: "offset", options: { offset: [0, 10] } },
                            { name: "arrow", options: { element: $pointer } },
                        ],
                    });
                    return () => {
                        popper.destroy();
                        done();
                    };
                },
                onSelect: ({ date, formattedDate, datepicker }) => {
                    const calendarInput = calInput
                        .closest(".calender-wrapper")
                        .querySelector("input");
                    if (calendarInput.classList.contains("error-active")) {
                        calendarInput.classList.remove("error-active");
                        calInput
                            .closest(".calender-wrapper")
                            .querySelector("span").innerHTML = "";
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
}
/* DOB calender Initialization */

// by the clicking of the teaser populate the card according to the id
document.addEventListener("DOMContentLoaded", function () {
    const teasers = document.querySelectorAll(
        ".banner-cards .cmp-container .teaser.banner-cards__item"
    );
    const popups = document.querySelectorAll(".child-plan-calculator");

    teasers.forEach((teaser, index) => {
        teaser.addEventListener("click", function () {
            // Hide all popups
            popups.forEach((popup) => {
                popup.style.display = "none";
            });
            // Display the corresponding popup based on index
            if (popups[index]) {
                popups[index].querySelectorAll('.child-plan-step')[0].style.display = 'block';
                popups[index].querySelector('form').reset();
                // if (index != 0) { 
                     popups[index].style.display = "block";
                    popups[index].querySelector('#previousBtn').classList.add('dsp-none');
                //}
               
            }
            //if (index == 0) {
                
            //}
        });
    });

    const closeButtons = document.querySelectorAll("#closePopupBtn");
    if (closeButtons.length > 0) {
        closeButtons.forEach((button) => {
            button.addEventListener("click", function () {
                // Hide the corresponding popup when close button is clicked
                const popup = button.closest(".child-plan-calculator");
                if (popup) {
                    popup.querySelectorAll('.child-plan-step').forEach(function (step) {
                        step.style.display = 'none';
                    });
                    popup.style.display = "none";
                }
            });
        });
    }
});

// // Function to refresh data

// document.addEventListener("DOMContentLoaded", function() {
//     function refreshData() {
//         console.log("Refreshing data...");
//     }
//     var continueButton = document.getElementById("continueBtn");
//     if (continueButton) { // Check if the button exists
//         continueButton.addEventListener("click", function() {
//             refreshData();
//         });
//     } else {
//         console.error("Button with ID 'continueBtn' not found.");
//     }
// });

// // Function to refresh data end

 // Function to format the input value with commas for every thousand separator and validate the input
 function formatAndValidateAmountInput(input) {
    let value = input.value.replace(/[^\d]/g, ''); 
    value = value.replace(/\B(?=(\d{3})+(?!\d))/g, ','); 
    if (value.startsWith('0')) {
        value = value.slice(1);
    }
    input.value = value;
 }

 document.getElementById('amountInput').addEventListener('input', function() {
    formatAndValidateAmountInput(this);
 });
