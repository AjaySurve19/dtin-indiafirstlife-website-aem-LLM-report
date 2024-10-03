import { ctaInteraction } from '../../../analytics/js/data-layer';
import { isFormValid, isOtpFormValid } from '../../../navigationifl/header/js/validation'
import { callTokenizationLoanAgainstPolicyApi, websiteotp } from './api'
import { callValidateOtpApi, callTokenizationpolicyDetails, webSiteTokenApi } from "./api"

document.addEventListener('DOMContentLoaded', function () {
  crossIconFunctionalityEvents();
  showHideDetailsOfForm();
  verifyOtpLoanAgainst();
  agentscreen();
  let checkbox = document.querySelector(".loan-policy-data #acknowlege");
  checkbox.addEventListener('change', function () {
    if (this.checked) {
      document.querySelector(".loan-policy-data #usercheckbox").innerHTML = '';
    }
  });
});

/* Input cross icon funtionality */
function crossIconFunctionalityEvents() {
  var crossIcons = document.querySelectorAll('.left_side_wrapper .cross-icon');
  var inputFields = document.querySelectorAll('.left_side_wrapper .input-field-wrapper input');

  if (crossIcons.length > 0) {
    crossIcons.forEach(function (eachCross) {
      eachCross.addEventListener('click', function (event) {
        var inputWrapper = event.target.closest('.input-field-wrapper');
        inputWrapper.querySelector('input').value = '';
        inputWrapper.querySelector('input').classList.remove('error-active');
        inputWrapper.querySelector('.error-txt').innerText = '';
        eachCross.style.display = "none";

        if (document.querySelector(".loan-against-policy-form-cont .getpolicydetails-error").textContent != '') {
          document.querySelector(".loan-against-policy-form-cont .getpolicydetails-error").textContent = '';
          //apiError.style.display = 'none';
        }

      });
    });
  }

  if (inputFields.length > 0) {
    inputFields.forEach(function (eachInput) {
      eachInput.addEventListener('input', function (event) {
        var crossIcon = event.target.closest('.input-field-wrapper').querySelector('.cross-icon');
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

document.addEventListener('DOMContentLoaded', function () {
  var inputField = document.getElementById('cal-inp');
  var datePicker = airDatePickerFn(inputField);

  // Function to reset or reinitialize the datepicker
  function resetDatepicker() {
    // Destroy existing datepicker instance
    datePicker.destroy();
    // Reinitialize datepicker
    datePicker = airDatePickerFn(inputField);
  }

  // Event listener for input changes
  inputField.addEventListener('input', function (event) {
    var inputValue = inputField.value;
    var sanitizedValue = inputValue.replace(/[^\d\/]/g, '');
    // Update the input field value with the sanitized value
    inputField.value = sanitizedValue;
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
      if (inputValue.length > 10) {
        inputField.value = inputValue.value.slice(0, 10);
      }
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

  var loginButton = document.querySelector('.left_side_inputs .login-buttn');
  loginButton.addEventListener('click', function () {
    // Reset or reinitialize the datepicker
    resetDatepicker();
  });

  inputField.addEventListener('keydown', function (event) {
    // Allow only digits and certain special keys (e.g., arrow keys, backspace, delete)
    if (!/^\d$/.test(event.key) && !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Backspace', 'Delete', 'Tab'].includes(event.key)) {
      event.preventDefault();
    } else if ((inputField.value.length === 2 || inputField.value.length === 5) && !['Backspace', 'Delete'].includes(event.key)) {
      event.preventDefault(); // Prevent typing more than 2 digits for day and month
    } else if (inputField.value.length >= 10 && !['Backspace', 'Delete'].includes(event.key)) {
      if (inputField.value.length > 10) {
        inputField.value = inputField.value.slice(0, 10);
      }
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

// to show and hide the form details on click of login Button and cancel button 
function showHideDetailsOfForm() {
  let logInBtn = document.querySelector(".login-buttn");
  let formDetails = document.querySelector(".loan-policy-data-cont");
  let cancelBtn = document.querySelector(".cancel-buttn");
  let formWithLoginButton = document.querySelector(".loan-against-policy-cont");

  logInBtn.addEventListener('click', function () {
    var form = $(".left_side_inputs");
    var formvaldation = isFormValid(form);
    document.querySelector(".loan-against-policy-form-cont .getpolicydetails-error").innerHTML = '';
    const currentUrl = window.location.href;
    const searchParams = new URLSearchParams(new URL(currentUrl).search);
    const resultValue = searchParams.get('policy');
    if (resultValue != null) {
      if (document.querySelector(".loan-policy-data-cont #acknowlege").checked == false) {
        formvaldation = false;
      }
    }
    if (formvaldation) {
      if (document.querySelector('.iflloader-section') != '' && document.querySelector('.iflloader-section') != null) {
        document.querySelector('.iflloader-section').style.display = "block";

      }

      callTokenizationLoanAgainstPolicyApi();
    }
  });
  cancelBtn.addEventListener('click', function (evt) {



    formDetails.style.display = "none";
    document.querySelector('.input-field-wrapper .policy-inp').value = '';
    var crossIcons = document.querySelectorAll('.loan-policy-data-form .right-icon-place');

    document.querySelector('.input-field-wrapper.input-field-flex').classList.remove('error-active')

    // Hide all cross icons by setting display to 'none'
    crossIcons.forEach(function (crossIcon) {
      crossIcon.style.display = 'none';
    });
    var crossIconsform = document.querySelectorAll('.loan-against-policy-form-cont .right-icon-place');
    // Hide all cross icons by setting display to 'none'
    crossIconsform.forEach(function (crossIcon) {
      crossIcon.style.display = 'none';
    });
    var inputWrapper = document.querySelector('.input-field-wrapper.input-field-flex');

    // Remove the "error-active" class
    inputWrapper.classList.remove('error-active');

    document.querySelector("#input-policy-numb").value;
    document.querySelector('.input_wrapper .calender-wrapper #cal-inp').value = '';

    var errorTextElement = document.querySelector('.loan-policy-data-form .input_wrapper .error-txt');
    if (errorTextElement) {
      errorTextElement.textContent = '';
    }
    formWithLoginButton.style.display = "block";
    document.querySelector(".loan-against-policy-data #requiredLoanAmt").value = "";
    document.querySelector(".loan-against-policy-form #input-policy-numb").value = "";
    document.querySelector(".loan-against-policy-form #input-policy-numb").nextElementSibling.style.display = "none";
    document.querySelector(".loan-against-policy-form #cal-inp").value = "";
    if (document.getElementById("requiredLoanAmt").value != '') {
      document.getElementById("requiredLoanAmt").value = '';
      document.querySelector("#requiredLoanAmt").nextElementSibling.style.display = "none";
    }
    ctaInteraction(evt.currentTarget.innerText.trim(),"",window.location.href.split("/").pop().split(".")[0].split("#")[0],"","");
  });
}

//Verify OTP Functionality willl check otp and hit api 
function verifyOtpLoanAgainst() {
  var openThankuPopupBtn = document.getElementById("openPopupBtn");
  /* Open Thank You popup */
  if (openThankuPopupBtn) {
    openThankuPopupBtn.addEventListener("click", function () {

      var form = $(this).closest(".sur-frm-wrps");
      var formvaldation = isOtpFormValid(form);
      if (formvaldation) {

        // if(document.querySelector('.iflloader-section')!='' && document.querySelector('.iflloader-section')!=null)
        // {
        //   document.querySelector('.iflloader-section').style.display="block";

        // }
        callValidateOtpApi()
          .then(function (resp) {
            websiteotp();
          })
          .catch(function (error) {
            showOtpErrorMessage(error);
          });
      } else {
        showOtpErrorMessage("Please Enter OTP");
      }
    });
  }
}


function showOtpErrorMessage(error) {
  let apiError = document.querySelector('.otp-validation .api-error');
  let otpInputs = document.querySelectorAll('.otp-validation input');
  apiError.textContent = error;
  apiError.style.display = 'block';
  console.error('Error:', error);

  if (otpInputs.length > 0) {
    otpInputs.forEach(function (eachInput) {
      eachInput.classList.add('error-active');
    });
  }
}

export function toWords(number) {
  const units = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  const teens = ['', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', 'ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

  function convertLessThanThousand(num) {
    if (num === 0) {
      return '';
    } else if (num < 10) {
      return units[num];
    } else if (num < 20) {
      return teens[num - 10];
    } else if (num < 100) {
      return tens[Math.floor(num / 10)] + ' ' + convertLessThanThousand(num % 10) + ' ';
    } else {
      return units[Math.floor(num / 100)] + ' hundred ' + convertLessThanThousand(num % 100);
    }
  }

  function convertNumberToWords(num) {
    if (num === 0) {
      return 'zero';
    }

    let result = '';
    let currentNum = num;
    let place = 0;

    do {
      const chunk = currentNum % 1000;
      if (chunk !== 0) {
        result = convertLessThanThousand(chunk) + getPlaceName(place) + ' ' + result;
      }
      currentNum = Math.floor(currentNum / 1000);
      place++;
    } while (currentNum > 0);

    return result.trim();
  }

  function getPlaceName(place) {
    const places = ['', 'thousand', 'million', 'billion', 'trillion', 'quadrillion', 'quintillion'];
    return places[place];
  }

  return convertNumberToWords(number);
}

export function openThankyouPopup() {
  var otpPopup = document.getElementById('popup');
  /* Close Otp popup */
  clearOtpPopup();
  otpPopup.style.display = 'none';
  document.body.style.overflow = 'auto';
  /* open thank you popup */
  var thankYouPopup = document.getElementById("popupreg");
  thankYouPopup.style.display = "flex";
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

document.querySelector("#requiredLoanAmt").addEventListener("input", function (element) {
  requiredloanammount(element)
})

function requiredloanammount(element) {
  const eligibleAmt = Number(document.getElementById("eligibleLoanAmt").textContent)
  const requiredAmt = Number(document.getElementById("requiredLoanAmt").value.replaceAll(",", ""));
  let value = element.currentTarget.value.replace(/[^\d]/g, '');
  element.currentTarget.value = value;
  value = Number(value).toLocaleString('en-IN');
  element.currentTarget.value = value;
  if (element.currentTarget.value == '0') {
    element.currentTarget.value = '';
  }
  var currentValue = element.currentTarget.value;
  var numericValue = currentValue.replaceAll(/[^0-9,]/g, '');
  element.currentTarget.value = numericValue;

  // Define the pattern to match only numeric characters
  var pattern = /^[0-9,]+$/;

  if (currentValue !== "" && currentValue !== undefined) {
    // Check if the input value matches the numeric pattern
    if (!pattern.test(currentValue)) {
      // Display error message and mark input as invalid
      document.querySelector("#requiredLoanAmt").parentElement.nextElementSibling.innerHTML = "Please enter an amount";
      document.querySelector("#requiredLoanAmt").parentElement.classList.add("error-active");
    } else {
      // Hide error message and mark input as valid
      document.querySelector("#requiredLoanAmt").parentElement.nextElementSibling.innerHTML = ""
      document.querySelector("#requiredLoanAmt").parentElement.classList.remove("error-active");
    }
  } else {
    // Display error message if input is empty and mark input as invalid
    document.querySelector("#requiredLoanAmt").parentElement.nextElementSibling.innerHTML = "Please enter an amount";
    document.querySelector("#requiredLoanAmt").parentElement.classList.add("error-active");
  }
  if (requiredAmt > eligibleAmt) {
    document.querySelector("#requiredLoanAmt").parentElement.nextElementSibling.innerHTML = "The Required Loan Amount should be Less than Eligible Loan Amount"
    document.querySelector("#requiredLoanAmt").parentElement.classList.add("error-active");
  } else {
    // if (document.querySelector("#requiredLoanAmt").parentElement.nextElementSibling.innerHTML == '') {
    document.querySelector("#requiredLoanAmt").parentElement.nextElementSibling.innerHTML = ""
    document.querySelector("#requiredLoanAmt").parentElement.classList.remove("error-active");
    //}
  }
}

/**Identify user screen or agent screen */
function agentscreen() {
  const currentUrl = window.location.href;
  const searchParams = new URLSearchParams(new URL(currentUrl).search);
  const resultValue = searchParams.get('policy');
  if (resultValue != null) {
    document.querySelector(".loan-policy-data #userotpbutton").style.display = "block";
    let formDetails = document.querySelector(".loan-policy-data-cont");
    let formWithLoginButton = document.querySelector(".loan-against-policy-cont");
    formDetails.style.display = "block";
    formWithLoginButton.style.display = "none";
    if (document.querySelector(".loan-policy-data #agentbutton").style.display == "block") {
      document.querySelector(".loan-policy-data #agentbutton").style.display = "none";
    }
    if (document.querySelector(".loan-policy-data .userscreen").style.display == "none") {
      document.querySelector(".loan-policy-data .userscreen").style.display = "block";
    }
    if (document.querySelector('.iflloader-section') != '' && document.querySelector('.iflloader-section') != null) {
      document.querySelector('.iflloader-section').style.display = "block";
    }
    callTokenizationpolicyDetails()
  } else {
    if (document.querySelector(".loan-policy-data .userscreen").style.display == "block") {
      document.querySelector(".loan-policy-data .userscreen").style.display = "none";
    }
    if (document.querySelector(".loan-policy-data #userotpbutton").style.display == "block") {
      document.querySelector(".loan-policy-data #userotpbutton").style.display = "none";
    }
    document.querySelector(".loan-policy-data #agentbutton").style.display = "block";
  }
}

/**Agent submit application click */
document.querySelector(".loan-policy-data #agentbutton").addEventListener('click', function () {
  const requiredAmt = document.getElementById("requiredLoanAmt").value;
  if (requiredAmt != null && requiredAmt != '') {
    if (document.querySelector("#requiredLoanAmt").parentElement.nextElementSibling.innerHTML == "" && document.querySelector("#requiredLoanAmt").parentElement.nextElementSibling.innerHTML != '0') {
      webSiteTokenApi();
    }
  } else {
    document.querySelector("#requiredLoanAmt").parentElement.nextElementSibling.innerHTML = "The Field is required"
    document.querySelector("#requiredLoanAmt").parentElement.classList.add("error-active");
  }
})

document.querySelector(".thnku-popup .close-pop").addEventListener('click', function (event) {
  let formDetails = document.querySelector(".loan-policy-data-cont");
  let formWithLoginButton = document.querySelector(".loan-against-policy-cont");
  if (formDetails.style.display == "block") {
    formDetails.style.display = "none";
    document.querySelector(".input-field-wrapper #input-policy-numb").value = '';
    document.querySelector('.input_wrapper .calender-wrapper #cal-inp').value = '';

  }
  if (document.getElementById("requiredLoanAmt").value != '') {
    document.getElementById("requiredLoanAmt").value = '';
    document.querySelector("#requiredLoanAmt").nextElementSibling.style.display = "none";
  }
  if (formWithLoginButton.style.display == "none") {
    formWithLoginButton.style.display = "block";
  }
  var crossIcons = document.querySelectorAll('.loan-policy-data-form .right-icon-place');

  // Hide all cross icons by setting display to 'none'
  crossIcons.forEach(function (crossIcon) {
    crossIcon.style.display = 'none';
  });
  var crossIconsform = document.querySelectorAll('.loan-against-policy-form-cont .right-icon-place');
  // Hide all cross icons by setting display to 'none'
  crossIconsform.forEach(function (crossIcon) {
    crossIcon.style.display = 'none';
  });
})

