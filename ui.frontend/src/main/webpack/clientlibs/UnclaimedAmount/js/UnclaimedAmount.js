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