import { isFormValid, isOtpFormValid } from "../../../navigationifl/header/js/validation";
import { callTokenizationGetCustomerDetails, callOtpTokenApi, callValidateOtpApi, callTokenizationApiLeadCreation } from './api';
import { showOtpErrorMessage } from './render';
import { sendotpClick,verifyOTP } from "../../../analytics/js/data-layer";

document.addEventListener("DOMContentLoaded", function () {
  surrenderformcalendar();
  sendOtpButtonClickEvent();
  resendOtpClickEvent();
  closeOtpPopup();
  verifyOtpPopupEvent();
  otpCursorShift();
  // setupOtpCursorShift
  crossIconFunctionalityEvents();
});


function surrenderformcalreset() {
  var inputField = document.getElementById('cal-inp-download');
  if (inputField.datePicker) {
    inputField.datePicker.destroy(); // Destroy existing date picker instance
    inputField.datePicker = null; // Clear the reference
  }

  var datePicker = airDatePickerFn(inputField); // Initialize new date picker
  inputField.datePicker = datePicker; // Store reference to the new date picker instance
  surrenderformcalendar(); // Re-apply the calendar and event listeners
}

/* Click Events */
function sendOtpButtonClickEvent() {
  const sendOtpButton = document.querySelector(".otp-btn");
  if (sendOtpButton)
    sendOtpButton.addEventListener("click", function (event) {
      event.preventDefault();

      var form = $(this).closest("form");
      var formvaldation = isFormValid(form);

      if (formvaldation) {
        sendotpClick(event.target.closest(".surrender-form").querySelector("[data-key=\"policyNumber\"]").value, event.target.closest(".surrender-form").querySelector("[data-key=\"dob\"]").value,
        event.target.closest(".surrender-form").querySelector("[data-key=\"MobileNo\"]")!=null?event.target.closest(".surrender-form").querySelector("[data-key=\"MobileNo\"]").value:"",
          'download surrender form', '');
        callTokenizationGetCustomerDetails()
          .then(function (resp) {
            console.log('Tokenization and customer details retrieval successful');
          })
          .catch(function (error) {
            console.error('Error:', error);
          });
      }
    });
}

function verifyOtpPopupEvent() {
  var openThankuPopupBtn = document.getElementById("openPopupBtn");
  var closethankuPopupBtn = document.getElementById("closePopupBtn");
  var thankYouPopup = document.getElementById("popupreg");

  /* Open Thank You popup */
  if (openThankuPopupBtn) {
    openThankuPopupBtn.addEventListener("click", function () {

      var form = $(this).closest(".sur-frm-wrps");
      var formvaldation = isOtpFormValid(form);
      surrenderformcalreset();
      if (formvaldation) {
        if (document.querySelector('.iflloader-section') !== null) {
          document.querySelector('.iflloader-section').style.display = "block";
        }
        callValidateOtpApi()
          .then(function (resp) {
            verifyOTP(document.querySelector("[data-key=\"MobileNo\"]")==null ? JSON.parse(localStorage.getItem("customerPolicyData")).clientDetailsResponse[0].mobileNumber : document.querySelector("[data-key=\"MobileNo\"]").value,"Success",'verify otp popup','','');
            callTokenizationApiLeadCreation();
          })
          .catch(function (error) {
            showOtpErrorMessage(error);
            verifyOTP(document.querySelector("[data-key=\"MobileNo\"]")==null ? JSON.parse(localStorage.getItem("customerPolicyData")).clientDetailsResponse[0].mobileNumber : document.querySelector("[data-key=\"MobileNo\"]").value,"Failure",'verify otp popup','','');
          });
      } else {
        showOtpErrorMessage("Please Enter OTP");
      }
    });
  }

  /* Close popup thank you popup cross click*/
  if (closethankuPopupBtn) {
    closethankuPopupBtn.addEventListener("click", function () {
      thankYouPopup.style.display = "none";
      clearDownloadSurrenderForm();
      surrenderformcalreset();
    });
  }

  /* Close popup if user clicks outside of it */
  if (thankYouPopup) {
    thankYouPopup.addEventListener("click", function (event) {
      if (event.target === thankYouPopup) {
        thankYouPopup.style.display = "none";
        clearDownloadSurrenderForm();
      }
    });
  }

}

/* OTP Popup Start */
const otpPopup = document.getElementById('popup');
export function openOtpPopup() {
  if (otpPopup) {
    otpPopup.style.display = "block";
    resetTimer();
    document.querySelector(".surrender-otp-popup #otpfirstfield").focus();
    document.body.style.overflow = "hidden";  /* Disable scrolling */
  }
}

/* OTP popup outside Click close popup Start */
function closeOtpPopup() {
  /*if (otpPopup) {
     otpPopup.addEventListener('click', function (event) {
          if (event.target === otpPopup) {
              clearOtpPopup();
              otpPopup.style.display = 'none';
              document.body.style.overflow = 'auto';  

              clearDownloadSurrenderForm();
          }
      });
  }*/
  document.querySelectorAll(".thnku-popup .close-pop").forEach(function(e){e.addEventListener('click', function (event) {

    //clearOtpPopup();
    otpPopup.style.display = 'none';
    document.body.style.overflow = 'auto';
    clearDownloadSurrenderForm();
  })});
  document.querySelectorAll(".download-surrender-form .thnku-popup .close-pop").forEach(function(e){e.addEventListener('click', function (event) {

    //clearOtpPopup();
    document.querySelector(".download-surrender-form .thnku-popup").style.display = 'none';
    document.body.style.overflow = 'auto';
    clearDownloadSurrenderForm();
  })});
  document.querySelector(".surrender-otp-popup .otp-btn .cancel-btn").addEventListener('click', function (event) {

    clearOtpPopup();
    otpPopup.style.display = 'none';
    document.body.style.overflow = 'auto';
    clearDownloadSurrenderForm();
  })
  document.querySelector(".surrender-otp-popup .close-pop .close-btn").addEventListener('click', function (event) {

    clearOtpPopup();
    resetTimer();
    otpPopup.style.display = 'none';
    document.body.style.overflow = 'auto';
    clearDownloadSurrenderForm();
  })
  document.querySelector(".surrender-otp-popup .mobile-wrap span").addEventListener('click', function (event) {

    clearOtpPopup();
    otpPopup.style.display = 'none';
    document.body.style.overflow = 'auto';
    clearDownloadSurrenderForm();
  })
}

function clearOtpPopup() {
  var otpPopupInputs = document.querySelectorAll('.otp-validation input');
  var apiError = document.querySelector('.otp-validation .api-error');
  if (otpPopupInputs.length > 0) {
    otpPopupInputs.forEach(function (eachInput) {
      eachInput.value = '';
      if (eachInput.classList.contains('error-active')) {
        eachInput.classList.remove('error-active');
      }
    });
  }

  if (apiError) {
    apiError.innerText = '';
  }
}

export function openThankyouPopup() {
  /* Close Otp popup */
  clearOtpPopup();
  otpPopup.style.display = 'none';
  document.body.style.overflow = 'auto';
  /* open thank you popup */
  var thankYouPopup = document.getElementById("popupreg");
  thankYouPopup.style.display = "flex";
}

/* Input cross icon funtionality */
function crossIconFunctionalityEvents() {
  var crossIcons = document.querySelectorAll('.surrender-form-wrapper .cross-icon');
  var inputFields = document.querySelectorAll('.surrender-form-wrapper .input_wrapper input');
  let apiError = document.querySelector('.surrender-form .surrender-form-api-error');

  if (crossIcons.length > 0) {
    crossIcons.forEach(function (eachCross) {
      eachCross.addEventListener('click', function (event) {
        var inputWrapper = event.target.closest('.input_wrapper');
        inputWrapper.querySelector('input').value = '';
        inputWrapper.querySelector('input').classList.remove('error-active');
        inputWrapper.querySelector('.error-txt').innerText = '';
        eachCross.style.display = "none";

        if (apiError.textContent != '') {
          apiError.textContent = '';
          apiError.style.display = 'none';
        }

      });
    });
  }

  if (inputFields.length > 0) {
    inputFields.forEach(function (eachInput) {
      eachInput.addEventListener('input', function (event) {
        var crossIcon = event.target.closest('.input_wrapper').querySelector('.cross-icon');
        if (crossIcon) {
          if (event.target.value.trim() !== '') {      /* Check if the input has a value */
            crossIcon.style.display = 'block';  /* Display the cross image */
          } else {
            crossIcon.style.display = 'none';  /* Hide the cross image if input is empty */
          }
        }
      });
    });
  }

}

/* Resend OTP Click */
function resendOtpClickEvent() {
  var resendOtp = document.querySelector('.surrender-otp-popup .resend-otp');
  if (resendOtp) {
    resendOtp.addEventListener('click', function (event) {
      event.preventDefault();
      callOtpTokenApi();
    })
  }
}

/* otp cursor shift */
function otpCursorShift() {
  var otpInputs = document.querySelectorAll('.otp-inputs');
  if (otpInputs.length > 0) {
    otpInputs.forEach(function (eachOtpInput, index) {
      eachOtpInput.addEventListener('input', function () {
        this.value = this.value.replace(/[^0-9]/g, '').replace(/(\..*?)\..*/g, '$1');
        var maxLength = parseInt(this.getAttribute('maxlength'));
        var currentLength = this.value.length;
        if (currentLength >= maxLength) {
          var nextInput = this.nextElementSibling;
          if (nextInput !== null) {
            nextInput.focus();
          }
        }
      });
      eachOtpInput.addEventListener('keydown', function (event) {
        if (event.keyCode === 8 && this.value.length === 0) {
          var previousInput = this.previousElementSibling;
          if (previousInput !== null && index > 0) {
            previousInput.focus();
          }
        }
      })
    })
  }
}



/* clear form fields */
function clearDownloadSurrenderForm() {
  var inputs = document.querySelectorAll('.surrender-form input');
  var crossIcons = document.querySelectorAll('.surrender-form .cross-icon');
  if (inputs.length > 0) {
    inputs.forEach(function (eachInput) {
      eachInput.value = '';
      if (eachInput.classList.contains("error-active")) {
        eachInput.classList.remove('error-active');
      }
      if (eachInput.closest('.input_wrapper').querySelector('.error-txt') && (eachInput.closest('.input_wrapper').querySelector('.error-txt')).innerText != '') {
        (eachInput.closest('.input_wrapper').querySelector('.error-txt')).innerText = '';
      }
    });
  }

  /* hide cross icons */
  if (crossIcons.length > 0) {
    crossIcons.forEach(function (eachIcon) {
      eachIcon.style.display = 'none';  /* Hide the cross image if input is empty */
    })
  }
}

function surrenderformcalendar() {
  var inputField = document.getElementById('cal-inp-download');

  // Initialize the date picker and store it on the input field
  var datePicker = airDatePickerFn(inputField);
  inputField.datePicker = datePicker;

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
        if (inputField.datePicker) {
          inputField.datePicker.destroy();
        }

        // Reinitialize datepicker with selected date
        inputField.datePicker = airDatePickerFn(inputField);
        inputField.datePicker.selectDate(selectedDate);
        inputField.datePicker.show();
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
    if (event.inputType === 'deleteContentBackward' && (inputValue.length === 2 || inputValue.length === 5 || inputValue.length === 10)) {
      inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
    }

    // Update datepicker when the year is manually entered
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
      var dateParts = inputValue.split('/');
      var selectedYear = parseInt(dateParts[2]);
      if (selectedYear !== new Date().getFullYear()) {
        var selectedDate = new Date(selectedYear, dateParts[1] - 1, dateParts[0]);
        inputField.datePicker.selectDate(selectedDate);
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
}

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

// Global variable to store timer interval
let timerInterval;

// Function to handle OTP timer
export function startOTPTimer() {
  const timerContainer = document.querySelector('.otp-timer');
  const timerDisplay = document.querySelector('.otp-timer .expired');
  const resendButton = document.querySelector('.error-pop-mobn');

  // Show the timer container and hide the resend button
  showElement(timerContainer);
  hideElement(resendButton);

  // Set initial time for the timer
  let remainingTime = 60;

  // Update the timer display every second
  timerInterval = setInterval(() => {
    updateTimerDisplay(timerDisplay, remainingTime);
    remainingTime--;

    // If time is up, stop the timer and show the resend button
    if (remainingTime < 0) {
      stopTimer();
      hideElement(timerContainer);
      showElement(resendButton);
    }
  }, 1000);
}

// Function to stop the timer
export function stopTimer() {
  clearInterval(timerInterval);
}

// Function to reset the timer
export function resetTimer() {
  stopTimer(); // Stop the timer if running
  const timerDisplay = document.querySelector('.otp-timer .expired');
  
  // Reset timer display and start a new timer
  timerDisplay.textContent = 60;
  startOTPTimer();
}

// Function to update the timer display
function updateTimerDisplay(timerDisplay, timeLeft) {
  timerDisplay.textContent = timeLeft;
  console.log(timerInterval);
}

// Function to show an element
function showElement(element) {
  element.classList.remove('dsp-none');
}

// Function to hide an element
function hideElement(element) {
  element.classList.add('dsp-none');
}
