// // calender-js-start
// const dateControl = document.querySelector('input[type="date"]');
// dateControl.value = "2023-06-01";
// console.log(dateControl.value); // prints "2023-06-01"
// console.log(dateControl.valueAsNumber);

// // calender-js-end

// function displayDatePickerIfBrowserDoesNotSupportDateType() {
//   var datePicker = document.querySelector(".date-pick");
//   if (datePicker && datePicker.type !== "date") {
//     $(".date-pick").datepicker();
//   }
// }

// $(document).ready(function ($) {
//   displayDatePickerIfBrowserDoesNotSupportDateType();
// });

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


//calender js functionality
document.addEventListener('DOMContentLoaded', function () {
  var currentDate = new Date();
  if (document.querySelector('#cal-inp')) {
    var airDatepicker = new AirDatepicker('#cal-inp', {
      position({ $datepicker, $target, $pointer, done }) {
        let popper = Popper.createPopper($target, $datepicker, {
          placement: 'bottom',
          modifiers: [
            {
              name: 'flip',
              options: {
                // fallbackPlacements: ['top', 'bottom'],
                padding: {
                  top: 10
                },
                'z-index': 200
              }
            },
            {
              name: 'offset',
              options: {
                offset: [0, 10]
              }
            },
            {
              name: 'arrow',
              options: {
                element: $pointer
              }
            }
          ]
        })


        return function completeHide() {
          popper.destroy();
          done();
        }
      }, onSelect({ date, formattedDate, datepicker }) {
        if (document.querySelector(".calender-wrapper input").classList.contains("error-active")) {
          document.querySelector(".calender-wrapper input").classList.remove("error-active");
          document.querySelector(".calender-wrapper span").innerHTML = '';
        }
      },
      autoClose: true,
      // buttons: ['today', 'clear'],
      locale: {
        days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
        months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
        monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        // today: 'Today',
        // clear: 'Clear',
        dateFormat: 'dd/MM/yyyy',
        timeFormat: 'hh:mm aa',
        firstDay: 0
      },
      maxDate: currentDate,
    });
    airDatepicker.init();
  }
});
