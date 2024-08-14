import { ctaInteraction, giftcitycampaignsubmitNow } from "../../../analytics/js/data-layer";
import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callTokenizationApiIFLI } from "../js/api";

document.addEventListener("DOMContentLoaded", function () {
  calenderInitialization();
  crossIconFunctionalityEvents();
  genderdivfunctionality();
  showteasers();
  changeselectedtextcolor();
  changeclrtoblue();
  submitbtnfunctionality();
  checkboxstyle();
  Countrycodematch();
  const amountin = document.querySelector('.incomeip[data-validation="onlynumeric"]');

  if (amountin) {
    amountin.addEventListener('input', function (event) {
      formatAndValidateAmountInput(event.currentTarget);
    });
  }

  document.querySelector('.checkboximg').checked = true

  const button = document.querySelector(".view-all-btn .cmp-button");
  const teasers = document.querySelectorAll(".wise-plan-teaser .cmp-teaser");
  teasers.forEach((teaser) => {
    teaser.classList.add("show");
  });

  if (teasers.length > 3) {
    teasers.forEach((teaser, index) => {
      if (index >= 3) {
        teaser.classList.remove("show");
        teaser.classList.add("remove");
      }
    });
  }
});

function checkboxstyle() {
  const agreeCheckbox = document.querySelector(".error-checkbox");
  const checkbox = document.querySelector(".checkboximg");

  checkbox.addEventListener("input", function () {
    if (!checkbox.checked) {
      agreeCheckbox.style.display = "block";
    } else {
      agreeCheckbox.style.display = "none";
    }
  });
}

// cross functionality

/* Input cross icon funtionality */
function crossIconFunctionalityEvents() {
  var crossIcons = $(
    ".investform .no-code-wrapper .right-icon-place, .investform .name-wrapper .right-icon-place,.investform .emailip-wrapper .right-icon-place, .investform .mobile-date-wrapper .mobileno-wrapper .cont-wrap .right-icon-place,.investform .income-education-container .income-wrapper .right-icon-place"
  );
  var inputFields = $(
    ".investform .name-wrapper input,.investform .no-code-wrapper input, .investform .emailip-wrapper input ,.investform .mobile-date-wrapper .mobileno-wrapper .cont-wrap input , .income-education-container .income-wrapper input"
  );

  crossIcons.on("click", function (event) {
    var inputWrapper = $(event.target).closest(
      ".name-wrapper ,.mobnumber,.emailip-wrapper,.cont-wrap ,.income-wrapper"
    );
    inputWrapper.find("input").val("");
    inputWrapper.find("input").removeClass("error-active");
    inputWrapper.find(".error-txt").text("");
    $(this).hide();
  });

  inputFields.on("input", function (event) {
    var crossIcon = $(event.target)
      .closest(".input_wrapper,.income-wrapper ")
      .find(".right-icon-place");
    if (crossIcon.length) {
      if ($(event.target).val().trim() !== "") {
        crossIcon.show();
      } else {
        crossIcon.hide();
      }
    }
  });
}

//gender div functionality

function genderdivfunctionality() {
  const genderDivs = document.querySelectorAll(
    ".investform .gender-container > div"
  );

  // Add event listener to each div
  genderDivs.forEach((div) => {
    div.addEventListener("click", function () {
      // Remove 'active' class from all divs
      genderDivs.forEach((div) => {
        div.classList.remove("active");
      });

      // Add 'active' class to the clicked div
      this.classList.add("active");
    });
  });
}

function showteasers() {
  const button = document.querySelector(".view-all-btn .cmp-button");
  const teasers = document.querySelectorAll(".wise-plan-teaser .cmp-teaser");

  if (button) {
    button.addEventListener("click", function () {
      ctaInteraction(document.querySelector('.wise-plan-container .view-all-btn').innerText.trim(), document.querySelector('.wise-plan-container .wise-plan-title').innerText.trim(), 'Open a world of ambitions with one wise plan!', '', '');
      if (button.textContent.trim() === "Show Less") {
        teasers.forEach((teaser, index) => {
          if (index < 3) {
            teaser.classList.remove("remove");
            teaser.classList.add("show");
          } else {
            teaser.classList.add("remove");
            teaser.classList.remove("show");
          }
        });
        button.textContent = "View More";
      } else {
        teasers.forEach((teaser, index) => {
          teaser.classList.remove("remove");
          teaser.classList.add("show");
        });
        button.textContent = "Show Less";
      }
    });
  }
}

function changeselectedtextcolor() {
  const selectedTexts = document.querySelectorAll(
    ".dropdown_container .dropdown_wrap .selectedText"
  );

  selectedTexts.forEach((selectedText) => {
    if (selectedText.textContent.trim() === "Select") {
      selectedText.classList.add("clrwhite"); // Add CSS class to change text color to red
    } else {
      selectedText.classList.remove("clrwhite");
    }
  });
}

function changeclrtoblue() {
  const selectedTexts = document.querySelectorAll(
    ".dropdown_container .dropdown_wrap ul li"
  );

  selectedTexts.forEach((selectedText) => {
    selectedText.addEventListener("click", function (event) {
      var pSelectedDropdownValue =
        event.currentTarget.parentElement.previousElementSibling;
      pSelectedDropdownValue.classList.add("blueclr");
      pSelectedDropdownValue.classList.remove("clrwhite");
    });
  });
}

function submitbtnfunctionality() {
  var submitBtn = document.querySelector(".submit-btn");
  var autherizedMesg = "";

  if (submitBtn) {
    submitBtn.addEventListener("click", function (event) {
      // giftcitycampaignsubmitNow('','', document.querySelector('.investin-container .mobnumber').value.trim(), document.querySelector('.investin-container .email-input').value.trim(), document.querySelector('.investin-container .dateinput').value.trim(), document.querySelector('.income-education-container .income-wrapper .selectedText ').textContent.trim(), document.querySelector('.education-wrapper  .selectedText ').textContent.trim(), document.querySelector('.occupation-cont  .selectedText ').textContent.trim(), document.querySelector('.gender-container  .active ').textContent.trim(), 'gift city campaign lead form', '')
      var agreeCheckbox = document.querySelector(".error-check");
      var checkbox = document.querySelector(".checkboximg");

      if (!checkbox.checked) {
        agreeCheckbox.style.display = "block";
      } else {
        agreeCheckbox.style.display = "none";
      }

      if (checkbox.checked) {

        autherizedMesg = ' Yes Authorized';
      }
      else {
        autherizedMesg = 'Not Authorized';
      }

      var form = $(this).closest(".investform").find(".input_wrapper");
      var formValidation = isFormValid(form);

      if (!checkbox.checked) {
        formValidation = false;
      }

      if (formValidation) {
        console.log("form is valid");
        if (formValidation) {
          if (
            document.querySelector(".iflloader-section") != "" &&
            document.querySelector(".iflloader-section") != null
          ) {
            document.querySelector(".iflloader-section").style.display =
              "block";
          }
        }

        callTokenizationApiIFLI(autherizedMesg);
        //  formreset()
      }
    });
  }
}

export function formreset() {
  document.querySelector(".investform .name-input").value = "";
  document.querySelector(".investform .mobnumber").value = "";
  document.querySelector(".investform .dateinput").value = "";
  document.querySelector(".investform .email-input").value = "";
  document.querySelector(".investform .incomeip").value = "";


  var defaultOptions = document.querySelectorAll(".selectedText");
  defaultOptions.forEach(function (defaultOption) {
    defaultOption.textContent = defaultOption.getAttribute("data-default");
  });

  var selectedTexts = document.querySelectorAll(".selectedText");

  selectedTexts.forEach(function (element) {
    element.classList.remove("blueclr");
  });

  var genderDivs = document.querySelectorAll(".gender-container div");
  genderDivs.forEach(function (div, index) {
    div.classList.remove("active");
    if (index === 0) {
      div.classList.add("active");
    }
  });

  // hide all icons
  var investinContainers = document.querySelectorAll(".investin-container");

  investinContainers.forEach(function (container) {
    var rightIconPlaces = container.querySelectorAll(".right-icon-place");
    rightIconPlaces.forEach(function (element) {
      element.style.display = "none";
    });
  });
}

function calenderInitialization() {
  var inputField = document.getElementById("bdate-js");
  var datePicker = airDatePickerFn(inputField);

  // Event listener for input changes
  if (inputField) {
    inputField.addEventListener("input", function (event) {
      var inputValue = inputField.value;

      // Check if the input matches the format "dd/mm/yyyy" with slashes
      if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
        var dateParts = inputValue.split("/");
        var selectedDate = new Date(
          dateParts[2],
          dateParts[1] - 1,
          dateParts[0]
        );

        // Check if the entered date is valid
        if (!isNaN(selectedDate.getTime())) {
          // Destroy existing datepicker instance
          datePicker.destroy();

          // Reinitialize datepicker with selected date
          datePicker = airDatePickerFn(inputField);
          datePicker.selectDate(selectedDate);
          datePicker.show();
        }
      } else if (/^\d{1,2}$/.test(inputValue)) {
        // Check if input is one or two digits
        if (parseInt(inputValue) > 31) return; // Prevent entering invalid day
        if (
          inputValue.length === 2 &&
          event.inputType !== "deleteContentBackward"
        )
          inputField.value += "/"; // Automatically add slash after day input
      } else if (/^\d{2}\/\d{1,2}$/.test(inputValue)) {
        // Check if input is in format dd/m or dd/mm
        var parts = inputValue.split("/");
        if (parseInt(parts[1]) > 12) return; // Prevent entering invalid month
        if (
          inputValue.length === 5 &&
          event.inputType !== "deleteContentBackward"
        )
          inputField.value += "/"; // Automatically add slash after month input
      } else if (/^\d{2}\/\d{2}\/\d{1,4}$/.test(inputValue)) {
        // Check if input is in format dd/mm/yyyy
        if (
          inputValue.length === 10 &&
          event.inputType !== "deleteContentBackward"
        )
          inputField.value += "/"; // Automatically add slash after year input
      }

      // Remove slash if user deletes it with backspace
      if (
        event.inputType === "deleteContentBackward" &&
        inputValue.length === 2
      ) {
        inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
      } else if (
        event.inputType === "deleteContentBackward" &&
        inputValue.length === 5
      ) {
        inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
      } else if (
        event.inputType === "deleteContentBackward" &&
        inputValue.length === 10
      ) {
        inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
      }

      // Update datepicker when the year is manually entered
      if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
        var dateParts = inputValue.split("/");
        var selectedYear = parseInt(dateParts[2]);
        if (selectedYear !== new Date().getFullYear()) {
          var selectedDate = new Date(
            selectedYear,
            dateParts[1] - 1,
            dateParts[0]
          );
          datePicker.selectDate(selectedDate);
        }
      }
    });
  }

  // Event listener for date selection
  datePicker.on("selectDate", function (date, data) {
    var formattedDate = formatDate(date);
    inputField.value = formattedDate;
    // hideError(); // Hide error message when a valid date is selected
    datePicker.hide();
  });

  inputField.addEventListener("keydown", function (event) {
    // Allow only digits and certain special keys (e.g., arrow keys, backspace, delete)
    if (
      !/^\d$/.test(event.key) &&
      ![
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Backspace",
        "Delete",
        "Tab",
      ].includes(event.key)
    ) {
      event.preventDefault();
    } else if (
      (inputField.value.length === 2 || inputField.value.length === 5) &&
      !["Backspace", "Delete"].includes(event.key)
    ) {
      event.preventDefault(); // Prevent typing more than 2 digits for day and month
    } else if (
      inputField.value.length >= 10 &&
      !["Backspace", "Delete"].includes(event.key)
    ) {
      event.preventDefault(); // Prevent typing more than 4 digits for year
    }
  });

  function airDatePickerFn(element) {
    var airDatepicker = new AirDatepicker(element, {
      container: "#scroll-container",
      position({ $datepicker, $target, $pointer, done }) {
        let popper = Popper.createPopper($target, $datepicker, {
          placement: "bottom",
          modifiers: [
            {
              name: "flip",
              options: {
                padding: {
                  top: 64,
                },
              },
            },
            {
              name: "offset",
              options: {
                offset: [0, 20],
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
      autoClose: true,
      maxDate: new Date(),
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
      },
    });
    airDatepicker.init();
    return airDatepicker;
  }

  function formatDate(date) {
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();

    // Ensure two digits for day and month
    day = day < 10 ? "0" + day : day;
    month = month < 10 ? "0" + month : month;

    return day + "/" + month + "/" + year;
  }
}

// thank-popup-js-start

document.getElementById("contact-js").addEventListener("click", function () {
  ctaInteraction(document.querySelector('.investin-container .contact-btn').innerText.trim(), document.querySelector('.investin-container .investin-title').innerText.trim(), "gift city campaign lead form", '', '');
  document.getElementById("thankYouPopup").style.display = "block";
  document.body.classList.add("popup-open");
});

document.getElementById("closePopupBtn").addEventListener("click", function () {
  document.getElementById("thankYouPopup").style.display = "none";
  document.body.classList.remove("popup-open");
  ctaInteraction('close button', '', "gift city campaign lead form", '', '');
});

window.addEventListener("click", function (event) {
  var popup = document.getElementById("thankYouPopup");
  if (event.target === popup) {
    popup.style.display = "none";
    document.body.classList.remove("popup-open");
  }
});


//   thankyou-pop-js-end


// countrycode and mobile no functionality start //

function Countrycodematch() {

  const selectedText = document.querySelector('.mobile-date-wrapper .no-code-wrapper .selectedText');
  const clickcontainer = document.querySelector('.cout-code')
  const mobNumberInput = document.querySelector('.mobile-date-wrapper .no-code-wrapper .mobnumber ');

  clickcontainer.addEventListener('click', function () {
    mobNumberInput.value = '';
    const selectedValue = selectedText.textContent.trim();
    mobNumberInput.classList.remove('error-active');
    document.querySelector('.cont-wrap  span').textContent = ''

    if (selectedValue === '+91') {
      mobNumberInput.setAttribute('minlength', '');
      mobNumberInput.setAttribute('maxlength', '10');
      mobNumberInput.setAttribute('data-validation', 'mobileNo');

    } else {
      mobNumberInput.setAttribute('minlength', '3');
      mobNumberInput.setAttribute('maxlength', '15');
      mobNumberInput.setAttribute('data-validation', 'onlynumericMobile');

    }
  });
}

// countrycode and mobile no functionality end //



function formatAndValidateAmountInput(input) {
  // Remove all non-numeric characters
  let value = input.value.replace(/[^\d]/g, '');

  // Remove leading zeros
  value = value.replace(/^0+/, '');

  // Convert the value to a number and format it with INR commas
  value = Number(value).toLocaleString('en-IN');
  if (value == '0') {
    value = '';
  }
  // Update the input value
  input.value = value;
}