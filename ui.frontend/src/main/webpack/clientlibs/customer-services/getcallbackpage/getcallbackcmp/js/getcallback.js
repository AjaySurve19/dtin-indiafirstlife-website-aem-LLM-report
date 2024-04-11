import { isFormValid } from "../../../../navigationifl/header/js/validation";
import { callTokenizationGetCustomerDetails, callTokenizationCreateCaseApi } from "../js/api";
import { clearBookTimePopupValues } from "../../../../customer-service/popup/js/popup";
import { FeedbackDateAnalytics } from "../js/analytics";

var imgElement = document.querySelector('.right-icon-place');
var DobAnalyticsFlag = true;

if (imgElement != null) {
  imgElement.addEventListener('click', function (event) {
    // Clear the input value
    imgElement.style.display = 'none';
    if (document.querySelector('.feedback-comment') != null) {
      //remove feedback comment
      document.querySelector('.feedback-comment').value = "";
    }


    //remove feedback  checkbox
    if (document.querySelector('#vehicle1') != null) {
      var remfeedbackcheck = document.querySelector('#vehicle1');
      remfeedbackcheck.checked = false;
    }

    if (document.querySelector('.getcallback-container .select-concern-catergory .selectedText') != null) {
      //remove feedback dropdown
      document.querySelector('.getcallback-container .select-concern-catergory .selectedText').innerHTML = document.querySelector('.getcallback-container .select-concern-catergory .selectedText').getAttribute("data-default")
    }

    let apiError = document.querySelector('.getcallback-tab-section .api-error');
    if (apiError && apiError.style.display == 'block') {
      apiError.style.display = 'none';
    }
    /* Hide API Error */
    let apiErrors = document.querySelector('.getcallback-container .getcustomerdetails-error');
    if (apiErrors && apiErrors.style.display == 'block') {
      apiErrors.style.display = 'none';
    }
    var triggerthis = imgElement.getAttribute('data-id');
    document.getElementById(triggerthis).value = '';
    document.querySelector(".hidden-block").style.display = "none";
    var fetchbutton = document.querySelector('.fetch-details-btn');
    if (fetchbutton) {
      fetchbutton.style.backgroundColor = '#19417A';
      if (document.querySelector('.fetch-details-btn').hasAttribute('disabled')) {
        document.querySelector('.fetch-details-btn').removeAttribute('disabled')
      }
    }
  });
}

// Get all elements with the class "policy-email"
var emailElements = document.querySelectorAll(".policy-email");
if (emailElements.length > 0) {
  // Iterate through the NodeList and add the input event listener to each element
  emailElements.forEach(function (emailElement) {
    emailElement.addEventListener("input", function (event) {
      // Check if the input has a value
      if (emailElement.value.trim() !== '') {

        imgElement.style.display = 'block'; // Display the cross image
        var eventId = event.target.getAttribute('id');
        if (event.currentTarget.value.length == event.currentTarget.maxLength && document.querySelector(".email-bdate-btn-wrapper .input_wrapper .error-txt").innerHTML != '') {
          this.classList.remove("error-active");
        } else if (document.querySelector(".email-bdate-btn-wrapper .input_wrapper .error-txt").innerHTML != '') {
          this.classList.add("error-active");
        } else {
          this.classList.remove("error-active");
        }
        if (document.querySelector(".hidden-block").style.display == "block") {
          document.querySelector(".hidden-block").style.display = "none";
        }
        if (document.querySelector(".calender-wrapper input").classList.contains("error-active")) {
          document.querySelector(".calender-wrapper input").classList.remove("error-active");
          document.querySelector(".calender-wrapper span").innerHTML = '';
        }
        if (document.querySelector('.get-back-tab .gender-select .selectedText') != null) {
          //remove feedback dropdown
          document.querySelector('.get-back-tab .gender-select .selectedText').innerHTML = document.querySelector('.get-back-tab .gender-select .selectedText').getAttribute("data-default")
        }
        if (document.querySelector('.getcallback-container .select-concern-catergory .selectedText') != null) {
          //remove feedback dropdown
          document.querySelector('.getcallback-container .select-concern-catergory .selectedText').innerHTML = document.querySelector('.getcallback-container .select-concern-catergory .selectedText').getAttribute("data-default")
        }
        var fetchbutton = document.querySelector('.fetch-details-btn');
        if (fetchbutton) {
          fetchbutton.style.backgroundColor = '#19417A';
          if (document.querySelector('.fetch-details-btn').hasAttribute('disabled')) {
            document.querySelector('.fetch-details-btn').removeAttribute('disabled')
          }
        }
        let apiError = document.querySelector('.getcallback-tab-section .api-error');
        if (apiError && apiError.style.display == 'block') {
          apiError.style.display = 'none';
        }
        //if(document.querySelector(".getcallback-container .input_wrapper").classList.contains(".valid")){

        //}
        imgElement.setAttribute('data-id', eventId);
      } else {
        imgElement.style.display = 'none';  // Hide the cross image
      }
    });
  });
}

//tab-functionality
document.addEventListener('DOMContentLoaded', function () {
  existingUserBookCallClick();
  var dateOfBirth = document.getElementById('cal-inp');
  if (dateOfBirth) {
    dateOfBirth.addEventListener('click', function () {
      document.querySelector(".hidden-block").style.display = "none";
      var fetchbutton = document.querySelector('.fetch-details-btn')
      fetchbutton.style.backgroundColor = '#19417A';
      if (document.querySelector('.fetch-details-btn').hasAttribute('disabled')) {
        document.querySelector('.fetch-details-btn').removeAttribute('disabled')
      }

    })
  }
})


document.addEventListener('DOMContentLoaded', function () {
  var getCallTabs = document.querySelectorAll('.getcalltab');
  if (getCallTabs.length > 0) {
    getCallTabs.forEach(function (tab) {
      tab.addEventListener('click', function (event) {


        if (document.querySelector('.feedback-comment') != null) {
          //remove feedback comment
          document.querySelector('.feedback-comment').value = "";
        }


        //remove feedback  checkbox
        if (document.querySelector('#vehicle1') != null) {
          var remfeedbackcheck = document.querySelector('#vehicle1');
          remfeedbackcheck.checked = false;
        }

        if (document.querySelector('.getcallback-container .select-concern-catergory .selectedText') != null) {
          //remove feedback dropdown
          document.querySelector('.getcallback-container .select-concern-catergory .selectedText').innerHTML = document.querySelector('.getcallback-container .select-concern-catergory .selectedText').getAttribute("data-default")
        }

        //remove span value from inactive tabs
        var removespanvalue = document.querySelector('.error-txt');
        removespanvalue.innerHTML = '';

        //change btn color


        //remove input value form inactive tabs
        var removeinputvalue = document.querySelectorAll('.policy-email');
        removeinputvalue.forEach(function (removeElement) {
          removeElement.value = '';
          if (removeElement.classList.contains("error-active")) {
            removeElement.classList.remove('error-active');
          }
        })
        document.querySelector(".calender-wrapper input").value = '';
        if (document.querySelector(".calender-wrapper input").classList.contains("error-active")) {
          document.querySelector(".calender-wrapper input").classList.remove("error-active");
          document.querySelector(".calender-wrapper span").innerHTML = '';
        }
        //remove input cross icon 
        var removecrossicon = document.querySelector('.right-icon-place');
        removecrossicon.style.display = "none";

        var letfetchbutton = document.querySelector('.fetch-details-btn')
        letfetchbutton.style.backgroundColor = '#19417A';
        if (document.querySelector('.fetch-details-btn').hasAttribute('disabled')) {
          document.querySelector('.fetch-details-btn').removeAttribute('disabled')
        }

        //remove the active from others
        var getcalltabs = document.querySelectorAll('.getcalltab');
        getcalltabs.forEach(function (col) {
          col.style.backgroundColor = "transparent";
        });

        var dataClass = event.target.getAttribute('data-class');
        event.target.style.backgroundColor = "#E4F5FC";

        //we need to find data-class according to our dataClass
        var csAllTabs = document.querySelectorAll('.cs-tabs-none');
        csAllTabs.forEach(function (col) {
          col.classList.add('dsp-none');

        });
        var collector = document.querySelectorAll('.' + dataClass);
        collector.forEach(function (col) {
          col.classList.remove('dsp-none');

        });

        /* Hide API Error */
        let apiError = document.querySelector('.getcallback-container .getcustomerdetails-error');
        if (apiError && apiError.style.display == 'block') {
          apiError.style.display = 'none';
        }
        /* hide customer policy details block */
        if (document.querySelector(".hidden-block").style.display == "block") {
          document.querySelector(".hidden-block").style.display = "none";
        }
      });
    });
  }



  // Assuming you want to capture the Backspace key press within a specific element with class "my-input"
  $('.policy-email').on('keydown', function (e) {
    // Check if the key pressed is the Backspace key (key code 8)
    if (e.which === 8) {
      // Your code to handle Backspace key press
      // console.log('Backspace key pressed!');
      document.querySelector(".hidden-block").style.display = "none";
      var fetchbutton = document.querySelector('.fetch-details-btn')
      fetchbutton.style.backgroundColor = '#19417A';
      if (document.querySelector(".email-bdate-btn-wrapper .input_wrapper .error-txt").innerHTML != '') {
        e.currentTarget.classList.add("error-active");
      } else {
        e.currentTarget.classList.remove("error-active");
      }
      if (document.querySelector('.feedback-comment') != null) {
        //remove feedback comment
        document.querySelector('.feedback-comment').value = "";
      }


      //remove feedback  checkbox
      if (document.querySelector('#vehicle1') != null) {
        var remfeedbackcheck = document.querySelector('#vehicle1');
        remfeedbackcheck.checked = false;
      }

      if (document.querySelector('.getcallback-container .select-concern-catergory .selectedText') != null) {
        //remove feedback dropdown
        document.querySelector('.getcallback-container .select-concern-catergory .selectedText').innerHTML = document.querySelector('.getcallback-container .select-concern-catergory .selectedText').getAttribute("data-default")
      }

    }
  });

  $("#fetchdetails-btn").click(function (event) {

    // Activate only the first radio button and uncheck others in the same group
    // var radioButtons = document.querySelectorAll('[name="choice1"]');
    // radioButtons[0].checked = true;

    // for (var i = 1; i < radioButtons.length; i++) {
    //   radioButtons[i].checked = false;
    // }

    //open ifl loder 

    var form = $(this).parent();

    var mainparent = $(this).closest(".getcallback-container");

    var form = $(this).parent();

    var mainparent = $(this).closest(".getcallback-container");

    //find inputs that are not hidden
    var visibleInput = mainparent.find(".email-bdate-btn-wrapper .input_wrapper .policy-email:not(.dsp-none)");
    console.log(visibleInput)

    var formvaldation = isFormValid(form);
    if (formvaldation) {
      var fetchbtn = document.querySelector('.fetch-details-btn');
      fetchbtn.style.backgroundColor = '#DEDCDD';
      fetchbtn.setAttribute('disabled', 'disabled')
      if (document.querySelector('.iflloader-section') != '' && document.querySelector('.iflloader-section') != null) {
        document.querySelector('.iflloader-section').style.display = "block";

      }




      callTokenizationGetCustomerDetails(event);
    }
    else {
      form.find(".email-date-wrapper input").each(function () {
        if (this.classList.contains("dsp-none") && this.classList.contains("error-active")) {
          this.classList.remove("error-active")
        }
        if (mainparent.find(".email-bdate-btn-wrapper .input_wrapper .error-txt")[0].innerHTML != '' && (!this.classList.contains("dsp-none"))) {
          this.classList.add("error-active")
        }

      });
      document.querySelector(".hidden-block").style.display = "none";
    }
  })
});


// calender
// document.addEventListener('DOMContentLoaded', function () {
//   var currentDate = new Date();
//   if (document.querySelector('#cal-inp')) {
//     var airDatepicker = new AirDatepicker('#cal-inp', {
//       position({ $datepicker, $target, $pointer, done }) {
//         let popper = Popper.createPopper($target, $datepicker, {
//           placement: 'bottom',
//           modifiers: [
//             {
//               name: 'flip',
//               options: {
//                 // fallbackPlacements: ['top', 'bottom'],
//                 padding: {
//                   top: 10
//                 },
//                 'z-index': 200
//               }
//             },
//             {
//               name: 'offset',
//               options: {
//                 offset: [0, 10]
//               }
//             },
//             {
//               name: 'arrow',
//               options: {
//                 element: $pointer
//               }
//             }
//           ]
//         })


//         return function completeHide() {
//           popper.destroy();
//           done();
//         }
//       }, onSelect({ date, formattedDate, datepicker }) {
//         if (document.querySelector(".calender-wrapper input").classList.contains("error-active")) {
//           document.querySelector(".calender-wrapper input").classList.remove("error-active");
//           document.querySelector(".calender-wrapper span").innerHTML = '';
//         }
//         if (DobAnalyticsFlag) {
//           FeedbackDateAnalytics(datepicker.$el);
//           DobAnalyticsFlag = false;
//         }
//         else {
//           DobAnalyticsFlag = true;
//         }
//       },
//       autoClose: true,
//       // buttons: ['today', 'clear'],
//       locale: {
//         days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
//         daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
//         daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
//         months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
//         monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
//         // today: 'Today',
//         // clear: 'Clear',
//         dateFormat: 'dd/MM/yyyy',
//         timeFormat: 'hh:mm aa',
//         firstDay: 0
//       },
//       maxDate: currentDate,
//     });
//     airDatepicker.init();
//   }
// });

document.addEventListener('DOMContentLoaded', function () {
  var inputField = document.getElementById('cal-inp-new');
  var datePicker = airDatePickerFn(inputField);

  // Event listener for input changes
  inputField.addEventListener('input', function (event) {
    var inputValue = inputField.value;

    // Check if the input matches the format "dd/mm/yyyy" with slashes
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
      var dateParts = inputValue.split('/');
      var selectedDate = new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);

      // Check if the entered date is valid
      if (!isNaN(selectedDate.getTime())) {
        // Destroy existing datepicker instance
        datePicker.destroy();

        // Reinitialize datepicker with selected date
        datePicker = airDatePickerFn(inputField);
        datePicker.selectDate(selectedDate);
        datePicker.show();
      }
    } else if (/^\d{1,2}$/.test(inputValue)) { // Check if input is one or two digits
      if (parseInt(inputValue) > 31) return; // Prevent entering invalid day
      if (inputValue.length === 2 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after day input
    } else if (/^\d{2}\/\d{1,2}$/.test(inputValue)) { // Check if input is in format dd/m or dd/mm
      var parts = inputValue.split('/');
      if (parseInt(parts[1]) > 12) return; // Prevent entering invalid month
      if (inputValue.length === 5 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after month input
    } else if (/^\d{2}\/\d{2}\/\d{1,4}$/.test(inputValue)) { // Check if input is in format dd/mm/yyyy
      if (inputValue.length === 10 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after year input
    }

    // Remove slash if user deletes it with backspace
    if (event.inputType === 'deleteContentBackward' && inputValue.length === 2) {
      inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
    } else if (event.inputType === 'deleteContentBackward' && inputValue.length === 5) {
      inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
    } else if (event.inputType === 'deleteContentBackward' && inputValue.length === 10) {
      inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
    }


    // Update datepicker when the year is manually entered
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
      var dateParts = inputValue.split('/');
      var selectedYear = parseInt(dateParts[2]);
      if (selectedYear !== new Date().getFullYear()) {
        var selectedDate = new Date(selectedYear, dateParts[1] - 1, dateParts[0]);
        datePicker.selectDate(selectedDate);
      }
    }
  });

  // Event listener for date selection
  datePicker.on('selectDate', function (date, data) {
    var formattedDate = formatDate(date);
    inputField.value = formattedDate;
    // hideError(); // Hide error message when a valid date is selected
    datePicker.hide();
  });

  inputField.addEventListener('keydown', function (event) {
    // Allow only digits and certain special keys (e.g., arrow keys, backspace, delete)
    if (!/^\d$/.test(event.key) && !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Backspace', 'Delete', 'Tab'].includes(event.key)) {
      event.preventDefault();
    } else if ((inputField.value.length === 2 || inputField.value.length === 5) && !['Backspace', 'Delete'].includes(event.key)) {
      event.preventDefault(); // Prevent typing more than 2 digits for day and month
    } else if (inputField.value.length >= 10 && !['Backspace', 'Delete'].includes(event.key)) {
      event.preventDefault(); // Prevent typing more than 4 digits for year
    }
  });
});

function airDatePickerFn(element) {
  var airDatepicker = new AirDatepicker(element, {
    container: '#scroll-container',
    position({ $datepicker, $target, $pointer, done }) {
      let popper = Popper.createPopper($target, $datepicker, {
        placement: 'bottom',
        modifiers: [
          {
            name: 'flip',
            options: {
              padding: {
                top: 64
              }
            }
          },
          {
            name: 'offset',
            options: {
              offset: [0, 20]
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
    },
    autoClose: true,
    maxDate: new Date(),
    locale: {
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      dateFormat: 'dd/MM/yyyy',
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
  day = day < 10 ? '0' + day : day;
  month = month < 10 ? '0' + month : month;

  return day + '/' + month + '/' + year;
}






//get a call back btn popup
/* document.addEventListener('DOMContentLoaded', function () {
  const getcallBtn = document.getElementById('getcallbtn');
  //const closeThankYouBtn = document.querySelectorAll('.cross-img-popup');
  const thankYouPopup = document.querySelector('.popup-thankyou');


  getcallBtn.addEventListener('click', function (event) {
    event.preventDefault();

    thankYouPopup.style.display = 'block';
    document.body.style.overflow = 'hidden';
  });


}); */
document.addEventListener('DOMContentLoaded', function () {
  const getcallBtn = document.getElementById('getcallbtn');
  const closeThankYouBtn = document.querySelectorAll('.cross-img-popup');
  const thankYouPopup = document.querySelector('.popup-thankyou');

  if (getcallBtn) {
    getcallBtn.addEventListener('click', function (event) {
      event.preventDefault();
      if (document.querySelector('.iflloader-section') != '' && document.querySelector('.iflloader-section') != null) {
        document.querySelector('.iflloader-section').style.display = "block";

      }
      callTokenizationCreateCaseApi();
      /* thankYouPopup.style.display = 'block';
      document.body.style.overflow = 'hidden'; */
    });
  }

  if (closeThankYouBtn) {
    closeThankYouBtn.forEach(function (btn) {
      btn.addEventListener('click', function () {
        thankYouPopup.style.display = 'none';
        document.body.style.overflow = 'auto';
        if (document.querySelectorAll(".your-details-container .your-details-data").length == 1 || document.querySelectorAll(".your-details-container .your-details-data") == null || document.querySelectorAll(".your-details-container")[0].style.display == '' || document.querySelectorAll(".your-details-container")[0].style.display == 'none') {
          if (document.querySelector('.feedback-comment') != null) {
            //remove feedback comment
            document.querySelector('.feedback-comment').value = "";
          }


          //remove feedback  checkbox
          if (document.querySelector('#vehicle1') != null) {
            var remfeedbackcheck = document.querySelector('#vehicle1');
            remfeedbackcheck.checked = false;
          }
          if (document.querySelector('.get-back-tab .gender-select .selectedText') != null) {
            //remove feedback dropdown
            document.querySelector('.get-back-tab .gender-select .selectedText').innerHTML = document.querySelector('.get-back-tab .gender-select .selectedText').getAttribute("data-default")
          }

          if (document.querySelector('.getcallback-container .select-concern-catergory .selectedText') != null) {
            //remove feedback dropdown
            document.querySelector('.getcallback-container .select-concern-catergory .selectedText').innerHTML = document.querySelector('.getcallback-container .select-concern-catergory .selectedText').getAttribute("data-default")
          }

          //remove span value from inactive tabs
          var removespanvalue = document.querySelector('.error-txt');
          removespanvalue.innerHTML = '';

          //change btn color


          //remove input value form inactive tabs
          var removeinputvalue = document.querySelectorAll('.policy-email');
          removeinputvalue.forEach(function (removeElement) {
            removeElement.value = '';
            if (removeElement.classList.contains("error-active")) {
              removeElement.classList.remove('error-active');
            }
          })
          document.querySelector(".calender-wrapper input").value = '';
          if (document.querySelector(".calender-wrapper input").classList.contains("error-active")) {
            document.querySelector(".calender-wrapper input").classList.remove("error-active");
            document.querySelector(".calender-wrapper span").innerHTML = '';
          }
          //remove input cross icon 
          var removecrossicon = document.querySelector('.right-icon-place');
          removecrossicon.style.display = "none";

          var letfetchbutton = document.querySelector('.fetch-details-btn')
          letfetchbutton.style.backgroundColor = '#19417A';
          if (document.querySelector('.fetch-details-btn').hasAttribute('disabled')) {
            document.querySelector('.fetch-details-btn').removeAttribute('disabled')
          }
          /* Hide API Error */
          let apiError = document.querySelector('.getcallback-container .getcustomerdetails-error');
          if (apiError && apiError.style.display == 'block') {
            apiError.style.display = 'none';
          }
          /* hide customer policy details block */
          if (document.querySelector(".hidden-block").style.display == "block") {
            document.querySelector(".hidden-block").style.display = "none";
          }
          var removespanvalue = document.querySelector('.error-txt');
          removespanvalue.innerHTML = '';

          var removeinputvalue = document.querySelectorAll('.policy-email');
          removeinputvalue.forEach(function (removeElement) {
            removeElement.value = '';
            if (removeElement.classList.contains("error-active")) {
              removeElement.classList.remove('error-active');
            }
          })
          var removeIcons = document.querySelectorAll('.getcallback-tab-section .right-icon-place');

          if (removeIcons.length > 0) {
            removeIcons.forEach(function (icon) {
              icon.style.display = 'none';
            });
          }
          if (document.querySelectorAll('.addname-value, .dateofbirth') != null) {
            var removeinputvalue = document.querySelectorAll('.addname-value, .dateofbirth');
            removeinputvalue.forEach(function (removeElement) {
              removeElement.value = '';

              removeElement.classList.remove('error-active');
              let datecalander = document.getElementById('datecalender');
              datecalander.nextElementSibling.classList.remove('d-block')
              datecalander.nextElementSibling.innerHTML = ""
              datecalander.classList.remove('error-active')

              //remove cross icon from inputs
              var removeIcons = document.querySelectorAll('.input_wrapper .right-icon-place');

              if (removeIcons.length > 0) {
                removeIcons.forEach(function (icon) {
                  icon.style.display = 'none';
                });
              }
            })
          }

          /* clear inputs Book a time Popup */
          clearBookTimePopupValues();
        }
      });
    });

  }
});

export function openThankYouPopup() {
  const thankYouPopup = document.querySelector('.popup-thankyou');
  thankYouPopup.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

// book slot btn
const popup = document.getElementById('askopenpopup');
//const closeBtn = document.getElementById('askclosepopup');
const timeSlotBtn = document.querySelector('#bookslotbtn');

if (timeSlotBtn) {
  timeSlotBtn.addEventListener('click', function (event) {
    event.preventDefault(); // Prevent the default form submission behavior
    var form = $(event.target).closest('.getcallback-tab-section');

    var formValidation = isFormValid(form);
    if (formValidation) {
      popup.setAttribute('data-key', event.target.getAttribute("data-key"));
      popup.style.display = 'block';
      document.body.style.overflow = 'hidden';
      $('#air-datepicker-global-container').addClass('z-index-max')
    } // Disable scrolling
  });
}

/* Commented as added in popup.js */
/* if (closeBtn) {
  closeBtn.addEventListener('click', function () {
    popup.style.display = 'none';
    document.body.style.overflow = 'auto'; // Enable scrolling
    // clear inputs Book a time Popup
    clearBookTimePopupValues();
    $('#air-datepicker-global-container').removeClass('z-index-max');
  });
} */

/* Commented as added in popup.js */
/* if (popup) {
  popup.addEventListener('click', function (event) {
    if (event.target === popup) {
      popup.style.display = 'none';
      document.body.style.overflow = 'auto'; // Enable scrolling
      $('#air-datepicker-global-container').removeClass('z-index-max');
    }
  });
} */



function existingUserBookCallClick() {
  let bookCallButton = document.querySelector('.askexpert-open #book-now-btn');
  if (bookCallButton) {
    bookCallButton.addEventListener('click', function (event) {
      var form = $(event.target).closest('.askexpert-open').find('form');
      var bookCallData = event;

      var formValidation = isFormValid(form);
      if (formValidation) {
        var count = 0;
        document.querySelectorAll('.book-slot .bookTime').forEach(function (div) {
          if (div.classList.contains("select")) {
            count++;
          }
        });
        if (count == 0) {
          document.querySelector(".ask-popup .bookslot-error").innerText = "Please select the time slot";
        } else {
          if ((event.target.closest('.askexpert-open')).getAttribute('data-key') == 'bookSlotButtonExistingUser') {
            callTokenizationCreateCaseApi(bookCallData);
          }
        }
      } else {
        form.find(".datecal-wrapper input").each(function () {
          if (this.classList.contains("dsp-none") && this.classList.contains("error-active")) {
            this.classList.remove("error-active")
          }
          if (form.find(".datecal-wrapper .error-txt").text() != '' && (!this.classList.contains("dsp-none"))) {
            this.classList.add("error-active")
          }

        });
        var count = 0;
        document.querySelectorAll('.book-slot .bookTime').forEach(function (div) {
          if (div.classList.contains("select")) {
            count++;
          }
        });
        if (count == 0) {
          document.querySelector(".ask-popup .bookslot-error").innerText = "Please select the time slot";
        }
        /* document.querySelector(".hidden-block").style.display = "none"; */
      }
    });
  }
}


let cmpTabs = document.querySelectorAll('.cmp-tabs__tab');
Array.from(cmpTabs).forEach(function (eleTab) {
  eleTab.addEventListener('click', function (e) {
    //remove span value from inactive tabs
    var removespanvalue = document.querySelector('.error-txt');
    removespanvalue.innerHTML = '';

    var removeinputvalue = document.querySelectorAll('.policy-email');
    removeinputvalue.forEach(function (removeElement) {
      removeElement.value = '';
      if (removeElement.classList.contains("error-active")) {
        removeElement.classList.remove('error-active');
      }
    })
    document.querySelector(".calender-wrapper input").value = '';
    if (document.querySelector(".calender-wrapper input").classList.contains("error-active")) {
      document.querySelector(".calender-wrapper input").classList.remove("error-active");
      document.querySelector(".calender-wrapper span").innerHTML = '';
    }
    if (document.querySelector('.get-back-tab .gender-select .selectedText') != null) {
      //remove feedback dropdown
      document.querySelector('.get-back-tab .gender-select .selectedText').innerHTML = document.querySelector('.get-back-tab .gender-select .selectedText').getAttribute("data-default")
    }
    if (document.querySelector('.getcallback-container .select-concern-catergory .selectedText') != null) {
      //remove feedback dropdown
      document.querySelector('.getcallback-container .select-concern-catergory .selectedText').innerHTML = document.querySelector('.getcallback-container .select-concern-catergory .selectedText').getAttribute("data-default")
    }
    /* clear inputs Book a time Popup */
    clearBookTimePopupValues();

    if (document.querySelector(".hidden-block").style.display == "block") {
      document.querySelector(".hidden-block").style.display = "none";
    }
    var fetchbutton = document.querySelector('.fetch-details-btn');
    if (fetchbutton) {
      fetchbutton.style.backgroundColor = '#19417A';
      if (document.querySelector('.fetch-details-btn').hasAttribute('disabled')) {
        document.querySelector('.fetch-details-btn').removeAttribute('disabled')
      }
    }

    //remove cross icon from inputs
    var removeIcons = document.querySelectorAll('.getcallback-tab-section .right-icon-place');

    if (removeIcons.length > 0) {
      removeIcons.forEach(function (icon) {
        icon.style.display = 'none';


      });
    }
    let apiError = document.querySelector('.getcallback-tab-section .api-error');
    if (apiError && apiError.style.display == 'block') {
      apiError.style.display = 'none';
    }
  })
});
