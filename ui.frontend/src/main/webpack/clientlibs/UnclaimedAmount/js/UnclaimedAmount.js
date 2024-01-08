// calender-js-start
const dateControl = document.querySelector('input[type="date"]');
dateControl.value = "2023-06-01";
console.log(dateControl.value); // prints "2023-06-01"
console.log(dateControl.valueAsNumber);

// calender-js-end

function displayDatePickerIfBrowserDoesNotSupportDateType() {
  var datePicker = document.querySelector(".date-pick");
  if (datePicker && datePicker.type !== "date") {
    $(".date-pick").datepicker();
  }
}

$(document).ready(function ($) {
  displayDatePickerIfBrowserDoesNotSupportDateType();
});

// calender - js2 - end;

// Drop down js

var dropdown = document.querySelectorAll(".dropdown_container");
if (dropdown.length > 0) {
  dropdown.forEach(function (element) {
    element.addEventListener("click", function (event) {
      closeDropdown();
      var selectContainer = event.target.querySelector(".dropdown-content");
      selectContainer =
        selectContainer != null
          ? selectContainer
          : event.target.nextElementSibling;
      if (
        selectContainer &&
        selectContainer.classList.contains("dropdown-content")
      ) {
        if (selectContainer.classList.contains("dsp-block")) {
          selectContainer.classList.add("dsp-none");
          selectContainer.classList.remove("dsp-block");
          event.target
            .closest(".dropdown_container")
            .classList.remove("rotate_img");
        } else {
          selectContainer.classList.add("dsp-block");
          selectContainer.classList.remove("dsp-none");
          event.target
            .closest(".dropdown_container")
            .classList.add("rotate_img");
        }
      }
    });
  });
}

var dropdownOptions = document.querySelectorAll(".dropdown-content");
if (dropdownOptions.length > 0) {
  dropdownOptions.forEach(function (element) {
    var selectedText = element;
    element.addEventListener("click", function (event) {
      var selectedDropdown = event.target.textContent;
      selectedText.previousElementSibling.textContent = selectedDropdown;
      try {
        if (event.currentTarget.classList.contains("dropdown-content")) {
          if (event.currentTarget.querySelector(".active")) {
            event.currentTarget
              .querySelector(".active")
              .classList.remove("active");
          }
          if (event.target.tagName == "LI") {
            event.target.classList.add("active");
          } else {
            event.target.parentElement.classList.add("active");
          }
        }
      } catch (error) {
        console.log(error);
      }

      if (event.target.tagName == "A") {
        event.target.parentNode.parentNode.classList.remove("dsp-block");
        event.target.parentNode.parentNode.classList.add("dsp-none");
      } else {
        event.target.parentNode.classList.remove("dsp-block");
        event.target.parentNode.classList.add("dsp-none");
      }
      event.target
        .closest(".dropdown_container")
        .classList.remove("rotate_img");
    });
  });
}

// Close dropdown when clicking outside of it
document.addEventListener("click", function (event) {
  if (!event.target.closest(".dropdown_container")) {
    closeDropdown();
  }
});

function closeDropdown() {
  document
    .querySelectorAll(".dropdown-content")
    .forEach(function (dropdownContent) {
      dropdownContent.classList.remove("dsp-block");
      dropdownContent.classList.add("dsp-none");
      dropdownContent
        .closest(".dropdown_container")
        .classList.remove("rotate_img");
    });
}
