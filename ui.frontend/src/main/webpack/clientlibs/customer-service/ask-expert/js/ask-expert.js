import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callTokenizationApiLeadCreation } from "../js/api";
import { selectTimeSlotValidation } from "../../popup/js/popup"
//select gender 
document.addEventListener('DOMContentLoaded', function () {
 // genderSelectionEvent();
  bookTimePopupEvent();
  branchLocatorBookCallClick();
  airDateInit();
});

// function genderSelectionEvent() {
//   const genderDivs = document.querySelectorAll('.gender div');
//   genderDivs.forEach(div => {
//     div.addEventListener('click', function () {
//       // Remove the 'selected' class from all elements
//       genderDivs.forEach(div => {
//         div.classList.remove('selected');
//       });

//       // Add the 'selected' class to the clicked element's parent div
//       this.classList.add('selected');

//       // Retrieve the selected gender
//       const selectedGender = this.textContent.trim().toLowerCase();
//       console.log('Selected gender:', selectedGender);
//       // Add your logic here, like updating a form field or performing other actions
//     });
//   });
// }

function bookTimePopupEvent() {
  //popup
  const myform = document.getElementById('myForm');
  const popup = document.getElementById('askopenpopup');
  const closeBtn = document.querySelectorAll('.close-popup-icon');
  const timeSlotBtn = document.querySelector('.ask-expert .time-slot');
  if (timeSlotBtn != null) {
    timeSlotBtn.addEventListener('click', function (event) {
      let form = $(this).parent().parent();
      let formvaldation = isFormValid(form);
      event.preventDefault(); // Prevent the default form submission behavior
      if (formvaldation) {
        if (document.querySelector('.iflloader-section') != "") {
          document.querySelector('.iflloader-section').style.display = "none";
        }
        popup.setAttribute('data-key', event.target.getAttribute("data-key"));
        popup.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Disable scrolling
        $('#air-datepicker-global-container').addClass('z-index-max')
        if ($('#caldate-timeSlot').length > 0) {
          $('#caldate-timeSlot').val(formatDate(new Date()));
        }
      }
    });
  }

  if (closeBtn.length > 0) {
    closeBtn.forEach(div => {
      div.addEventListener('click', function () {
        popup.style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scrolling 
        $('#air-datepicker-global-container').removeClass('z-index-max');
        $('.askexpert-open .datecal-wrapper input').removeClass("error-active");
        $('#book-now-btn').removeAttr('disabled');
        $('#book-now-btn').css('opacity', '');
       
        // document.querySelectorAll('.gender div').forEach(function(element,index){
        //   if (index == 0) {
        //     element.classList.add('selected');
        //   } else { 
        //     element.classList.remove('selected');
        //   }
        // });
        resetDatepicker();
        if ($('#caldate-timeSlot').length > 0) {
          $('#caldate-timeSlot').val(formatDate(new Date()));
        }
      });
    });
  }

  if (myform) {
    myform.addEventListener('click', function (event) {
      if (event.target === myform) {
        popup.style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scrolling
      }
    });
  }
}

if (document.querySelector('.ask-expert .call-back') != null) {
  document.querySelector('.ask-expert .call-back').addEventListener('click', function (event) {

    var form = $(this).parent().parent();
    var formvaldation = isFormValid(form);
    const thankYouPopup = document.querySelector('.popup-thankyou');
    event.preventDefault();
    if($('.datecal-wrapper .error-txt').text()!=''){
      $('.datecal-wrapper input').addClass("error-active");
      formvaldation=false;
    }
    if (formvaldation) {
      if (document.querySelector('.iflloader-section') != '' && document.querySelector('.iflloader-section') != null) {
        document.querySelector('.iflloader-section').style.display = "block";

      }
      callTokenizationApiLeadCreation();
      /* thankYouPopup.style.display = 'block';
      document.body.style.overflow = 'hidden'; */
    }
  });
}

/* Open Thank You Pop up on Lead creation success */
export function openThankYouPopup() {
  document.querySelector('.popup-thankyou').style.display = 'block';
  document.body.style.overflow = 'hidden';
}

if (document.querySelector(".popup-thankyou") != null) {
  document.querySelector(".popup-thankyou").addEventListener('click', function (event) {
    if (event.target === document.querySelector(".popup-thankyou")) {
      document.querySelector(".popup-thankyou").style.display = 'none';
      document.body.style.overflow = 'auto'; // Enable scrolling
    } else if (event.target === document.querySelector(".popup-thankyou-section")) {
      document.querySelector(".popup-thankyou").style.display = 'none';
      document.body.style.overflow = 'auto'; // Enable scrolling
    } else if (event.target.classList.contains("cross-img-popup")) {
      document.querySelector(".popup-thankyou").style.display = 'none';
      document.body.style.overflow = 'auto'; // Enable scrolling
    }
    if (document.querySelector(".askexpert-form .name-input") != null) {
      var formaskclear = document.querySelectorAll('.askexpert-form .name-input');
      formaskclear.forEach(function (removeElement) {
        removeElement.value = '';
        removeElement.nextElementSibling.style.display = "none"
      })
      document.querySelector("#caldate-timeSlot").value = '';
    }
    if (document.querySelectorAll(".your-details-container").length > 0) {
      if (document.querySelectorAll(".your-details-container .your-details-data").length == 1 || document.querySelectorAll(".your-details-container .your-details-data") == null || document.querySelectorAll(".your-details-container")[0].style.display == '' || document.querySelectorAll(".your-details-container")[0].style.display == 'none') {
        if (document.querySelector('.feedback-comment') != null) {
          //remove feedback comment
          document.querySelector('.feedback-comment').value = "";
        }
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
      if (document.querySelector('.get-back-tab .reasonforcall-wrapper .gender-select .selectedText') != null) {
        //remove feedback dropdown
        document.querySelector('.get-back-tab  .reasonforcall-wrapper .gender-select .selectedText').innerHTML = document.querySelector('.get-back-tab .reasonforcall-wrapper .gender-select .selectedText').getAttribute("data-default")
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
          var removeIcons = document.querySelectorAll('.getcallback-tab-section .right-icon-place');

          if (removeIcons.length > 0) {
            removeIcons.forEach(function (icon) {
              icon.style.display = 'none';
            });
          }
        })
      }
      if ($('#caldate-timeSlot').length > 0) {
        $('#caldate-timeSlot').val(formatDate(new Date()));
      }
    }
  });
}

function branchLocatorBookCallClick() {
  let bookCallButton = document.querySelector('.askexpert-open #book-now-btn');
  if (bookCallButton) {
    bookCallButton.addEventListener('click', function (event) {
      const askExpertPopup = document.querySelector('.askexpert-open');
      if(askExpertPopup.hasAttribute("data-header-cta")==false){
      event.preventDefault();
      var form = $(event.target).closest('.askexpert-open').find('form');
      var bookCallData = event;

      var formValidation = isFormValid(form);
      if (formValidation) {
        var isTimeSlotSelected = selectTimeSlotValidation();
        if (isTimeSlotSelected) {
          if (event.target.getAttribute("id") == 'book-now-btn') {
            callTokenizationApiLeadCreation(bookCallData);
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
        selectTimeSlotValidation();}
        /* document.querySelector(".hidden-block").style.display = "none"; */
      }
    });
  }
}

function addClassToTimeSlots(timeSlots, timeDate) {
  const customTime = timeDate ? new Date(timeDate) : new Date(); // Get the custom input date or the current date
  const currentTime = new Date(); // Get the current time
  const currentYear = currentTime.getFullYear(); // Get the current year
  const currentMonth = currentTime.getMonth(); // Get the current month
  const currentDay = currentTime.getDate(); // Get the current day
  const currentHour = currentTime.getHours(); // Get the current hour

  // Check if the custom input date is a past date
  if (timeDate && customTime < new Date(currentYear, currentMonth, currentDay)) {
    return true;
  }

  // Check if the custom input date is a future date
  if (timeDate) {
    const customTime = new Date(timeDate);
    const customYear = customTime.getFullYear();
    const customMonth = customTime.getMonth();
    const customDay = customTime.getDate();

    if (customYear > currentYear ||
      (customYear === currentYear && customMonth > currentMonth) ||
      (customYear === currentYear && customMonth === currentMonth && customDay > currentDay)) {
      return false;
    }
  }

  const [startTimeStr, endTimeStr] = timeSlots.split(' - '); // Split the time slot into start and end times
  const startTime = parseTime(startTimeStr); // Parse the start time
  const endTime = parseTime(endTimeStr); // Parse the end time

  // Calculate the duration of the time slot
  const duration = endTime - startTime;

  // Calculate the remaining time within the time slot
  const remainingTime = endTime - currentTime;

  // Check if the time slot is expired
  const isExpired = currentHour > endTime || (currentHour === endTime && remainingTime <= duration / 2);

  return isExpired;
}

// Function to parse time strings in "h:mm AM/PM" format and return the hour
function parseTime(timeStr) {
  const [time, period] = timeStr.split(' ');
  const [hours, minutes] = time.split(':');
  let hours24 = parseInt(hours);
  if (period === 'PM' && hours24 !== 12) {
    hours24 += 12; // Convert to 24-hour format if PM (except for 12 PM)
  } else if (period === 'AM' && hours24 === 12) {
    hours24 = 0; // 12 AM is 0 hours in 24-hour format
  }
  return hours24; // Return the hour
}
export function resetDatepicker() {
  var inputField = document.getElementById('caldate-timeSlot');
  var datePicker = airDatePickerFn(inputField);
  // Destroy existing datepicker instance
  datePicker.destroy();
  // Reinitialize datepicker
  datePicker = airDatePickerFn(inputField);
  updateTimeSlots(inputField.value);
}
 // Function to update time slots based on date input
 function updateTimeSlots(inputValue) {
  if (inputValue != "") {
    let dateParts = inputValue.split('/');
    let formattedDate = new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);
    var currenttimestamp = new Date();
    currenttimestamp.setHours(0, 0, 0, 0);
    $('.book-slot input').each(function () {
      let bookTime = $(this).attr('placeholder');
      if (formattedDate <= currenttimestamp) {
        if (addClassToTimeSlots(bookTime, formattedDate.toDateString())) {
          // console.log(`${bookTime} has expired.`);
          $(this).addClass('expired-time');
          $(this).removeClass('select');
          $(this).prop('disabled', true);
          if (formattedDate < currenttimestamp) {
            $('.datecal-wrapper .error-txt').html('select proper date');
            if ($('.askexpert-open .datecal-wrapper .error-txt').text() != '') {
              $('.askexpert-open .datecal-wrapper input').addClass("error-active")
            }
          }
        } else {
          // console.log(`${bookTime} is within the current hour.`);
          $(this).removeClass('expired-time');
          $(this).prop('disabled', false);
          // jQuery code to set inner HTML of error-txt class


        }
      } else {
        $('.book-slot input').removeClass('expired-time');
        $('.book-slot input').prop('disabled', false);
        $('.datecal-wrapper .error-txt').html('');
        $('.askexpert-open .datecal-wrapper input').removeClass("error-active");
      }
    })
    let selectone = false;
    $('.book-slot input').each(function () {
      if (selectone == false) {
        if (!$(this).hasClass('expired-time')) {
          $(this).addClass('select');
          selectone = true;
        }
      }
    })
  }
  else {
    $('.book-slot input').addClass('expired-time');
    $('.book-slot input').prop('disabled', true);
    if($('.datecal-wrapper .error-txt').text()!=''){
      $('.datecal-wrapper input').addClass("error-active")
    }
    $('#book-now-btn').removeAttr('disabled');
    $('#book-now-btn').css('opacity', '');
  }
}
function airDateInit() {
  var inputField = document.getElementById('caldate-timeSlot');
  var datePicker = airDatePickerFn(inputField);

  // Event listener for input changes
  inputField.addEventListener('input', function (event) {
    var inputValue = inputField.value.replace(/[^\d/]/g, '');
    this.value = inputValue;
   
    $('.book-slot input').each(function () {
      $(this).removeClass('expired-time');
      $(this).removeClass('select');
      $(this).prop('disabled', false);
    })
    if (inputValue == '') { 
      $('.book-slot input').each(function () {
        $(this).addClass('expired-time');
        $(this).removeClass('select');
        $(this).prop('disabled', true);
      })
    }
    $('#book-now-btn').removeAttr('disabled');
      $('#book-now-btn').css('opacity', '');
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

        // Update time slots based on the selected date
        updateTimeSlots(inputValue);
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
        updateTimeSlots(inputValue);
      }
    }

  });

  // Event listener for date selection
  datePicker.on('selectDate', function (date, data) {
    var formattedDate = formatDate(date);
    console.log(`----${formattedDate}`);
    inputField.value = formattedDate;
    // hideError(); // Hide error message when a valid date is selected
    datePicker.hide();
  });

  inputField.addEventListener('keydown,keypress', function (event) {
    // Allow only digits and certain special keys (e.g., arrow keys, backspace, delete)
    if (!/^\d$/.test(event.key) && !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Backspace', 'Delete', 'Tab'].includes(event.key)) {
      event.preventDefault();
    } else if ((inputField.value.length === 2 || inputField.value.length === 5) && !['Backspace', 'Delete'].includes(event.key)) {
      event.preventDefault(); // Prevent typing more than 2 digits for day and month
    } else if (inputField.value.length >= 10 && !['Backspace', 'Delete'].includes(event.key)) {
      event.preventDefault(); // Prevent typing more than 4 digits for year
    }
    updateTimeSlots(event.target.value);
  });

  if ($('#caldate-timeSlot').length > 0) {
    $('#caldate-timeSlot').val(formatDate(new Date()));
  }
  updateTimeSlots(inputField.value);
}

function airDatePickerFn(element) {
  var currentDate = new Date();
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
    locale: {
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      dateFormat: 'dd/MM/yyyy',
    },
    minDate: currentDate, // Set minimum date to current date
    onSelect: function (formattedDate) {
      var currenttimestamp = new Date();
      currenttimestamp.setHours(0, 0, 0, 0);
      $('.book-slot input').each(function () {
            $(this).removeClass('select');
      })
      $('.book-slot input').each(function () {
        let bookTime = $(this).attr('placeholder');
        if (formattedDate.date <= currenttimestamp) {
          if (addClassToTimeSlots(bookTime, formattedDate.date.toDateString())) {
            // console.log(`${bookTime} has expired.`);
            $(this).addClass('expired-time');
            $(this).removeClass('select');
            $(this).prop('disabled', true);
            if (formattedDate.date < currenttimestamp) {
              $('.datecal-wrapper .error-txt').html('select proper date');
              if ($('.askexpert-open .datecal-wrapper .error-txt').text() != '') {
                $('.askexpert-open .datecal-wrapper input').addClass("error-active")
              }
              $('#book-now-btn').attr('disabled', 'true');
              $('#book-now-btn').css('opacity', '0.5');
            }
          } else {
            // console.log(`${bookTime} is within the current hour.`);
            $(this).removeClass('expired-time');
            $(this).prop('disabled', false);
          }
        } else {
          $('.book-slot input').removeClass('expired-time');
          $('.book-slot input').prop('disabled', false);
          $('.datecal-wrapper .error-txt').html('');
          $('.askexpert-open .datecal-wrapper input').removeClass("error-active");
          $('#book-now-btn').removeAttr('disabled');
          $('#book-now-btn').css('opacity', '');
        }
          let selectone = false;
        $('.book-slot input').each(function () {
          if (selectone == false) {
            if (!$(this).hasClass('expired-time')) {
              $(this).addClass('select');
              selectone = true;
            }
          }
        })
        
      });

    }
  });
  airDatepicker.init();
  return airDatepicker;
}

export function formatDate(date) {
  var day = date.getDate();
  var month = date.getMonth() + 1;
  var year = date.getFullYear();

  // Ensure two digits for day and month
  day = day < 10 ? '0' + day : day;
  month = month < 10 ? '0' + month : month;

  return day + '/' + month + '/' + year;
}

function parseentireDate(dateString) {
  var parts = dateString.split('/');
  var day = parseInt(parts[0], 10);
  var month = parseInt(parts[1], 10) - 1; // Months are 0-based in JavaScript
  var year = parseInt(parts[2], 10);

  // Create a new Date object
  var date = new Date(year, month, day, 0, 24, 5); // Hours, minutes, seconds

  // Format the date according to the desired format
  var formattedDate = date.toString();
  return formattedDate
}


// populate the cross icon when user filling the input filed 
function crossIconFunctionalityEvents() {
  var crossIcons = $('#myForm .right-icon-place');
  var inputFields = $('#myForm input');

  crossIcons.on('click', function (event) {
    var inputWrapper = $(event.target).closest('.cust-name-contact'); // Updated class name here
    inputWrapper.find('input').val('');
    inputWrapper.find('input').removeClass('error-active');
    inputWrapper.find('.error-txt').text('');
    $(this).hide();
  });

  inputFields.on('input', function (event) {
    var crossIcon = $(this).closest('.cust-name-contact').find('.right-icon-place'); // Updated class name here
    if ($(this).val().trim() !== '') {
      crossIcon.show();
    } else {
      crossIcon.hide();
    }
  });
}

document.addEventListener('DOMContentLoaded', function () {
  crossIconFunctionalityEvents();
});

