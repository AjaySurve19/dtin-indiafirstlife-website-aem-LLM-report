const subscribe = document.querySelector(".otp-btn");
const popup = document.getElementById("popup");
const closeBtn = document.querySelector(".surrender-otp-popup");

subscribe.addEventListener("click", function (event) {
  event.preventDefault(); // Prevent the default form submission behavior

  // Assuming you want to show the popup unconditionally
  popup.style.display = "block";
  document.body.style.overflow = "hidden"; // Disable scrolling
});

closeBtn.addEventListener("click", function () {
  popup.style.display = "none";
  document.body.style.overflow = "auto"; // Enable scrolling
});

popup.addEventListener("click", function (event) {
  if (event.target === popup) {
    popup.style.display = "none";
    document.body.style.overflow = "auto"; // Enable scrolling
  }
});

// let subscribes = document.querySelector(".verify-btn");
// const popups = document.getElementById("popups");
// const closeBtns = document.querySelector(".thnku-popup");

// subscribe.addEventListener("click", function (event) {
//   event.preventDefault(); // Prevent the default form submission behavior

//   // Assuming you want to show the popup unconditionally
//   popups.style.display = "block";
//   document.body.style.overflow = "hidden"; // Disable scrolling
// });

// closeBtns.addEventListener("click", function () {
//   popups.style.display = "none";
//   document.body.style.overflow = "auto"; // Enable scrolling
// });

// popups.addEventListener("click", function (event) {
//   if (event.target === popup) {
//     popups.style.display = "none";
//     document.body.style.overflow = "auto"; // Enable scrolling
//   }
// });
document.addEventListener("DOMContentLoaded", function () {
  var openPopupBtn = document.getElementById("openPopupBtn");
  var closePopupBtn = document.getElementById("closePopupBtn");
  var popup = document.getElementById("popupreg");

  // Open popup
  openPopupBtn.addEventListener("click", function () {
    popup.style.display = "flex";
  });

  // Close popup
  closePopupBtn.addEventListener("click", function () {
    popup.style.display = "none";
  });

  // Close popup if user clicks outside of it
  window.addEventListener("click", function (event) {
    if (event.target === popup) {
      popup.style.display = "none";
    }
  });
});

//calender
document.addEventListener("DOMContentLoaded", function () {
  var currentDate = new Date();
  if (document.querySelector("#cal-inp")) {
    var airDatepicker = new AirDatepicker("#cal-inp", {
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
        var calendarInput = document.querySelector(".calender-wrapper input");
        if (calendarInput.classList.contains("error-active")) {
          calendarInput.classList.remove("error-active");
          document.querySelector(".calender-wrapper span").innerHTML = "";
        }
      },
      autoClose: true,
      // buttons: ['today', 'clear'],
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
  }
});



var imgElement = document.querySelector('.right-icon-place');
var inputElements = document.querySelectorAll('.policynm, .Mobilenm');

// Functionality for clearing inputs and hiding the cross icon
function clearInputAndHideCross() {
  inputElements.forEach(function (inputElement) {
    inputElement.value = '';
  });
  imgElement.style.display = 'none';
}

// Add click event listener to the cross icon
if (imgElement !== null) {
  imgElement.addEventListener('click', function (event) {
    clearInputAndHideCross();
  });
}

// Add input event listener to each input element
inputElements.forEach(function (inputElement) {
  inputElement.addEventListener('input', function (event) {
    if (inputElement.value.trim() !== '') {
      imgElement.style.display = 'block'; // Display the cross image
    } else {
      imgElement.style.display = 'none'; // Hide the cross image if input is empty
    }
  });
});
