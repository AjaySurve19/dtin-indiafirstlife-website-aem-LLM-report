import { callTokenizationGetUnclaimAmountApi, callGetUnclaimAmountApi } from './api'
import { renderPolicyDetails } from './render';
import { isFormValid } from '../../navigationifl/header/js/validation';
import { loginbuttonClick } from "../../analytics/js/data-layer";
// calender-js-start
document.addEventListener('DOMContentLoaded', function () {
  calenderInitialization();
  hidePolicyDetailsSection();
  categoryDropdownClick();
  loginButtonClickEvent();
  crossIconFunctionalityEvents();

  $('#pan').on('input', function () {
    var currentValue = $(this).val();
    $(this).val(currentValue.toUpperCase());
  });

  $('#backButton').on('click', function () {
    // if (document.querySelector('.iflloader-section') != "") {
    //   document.querySelector('.iflloader-section').style.display = "block";
    // }
    // setTimeout(() => {
    //   if (document.querySelector('.iflloader-section') != "") {
    //     document.querySelector('.iflloader-section').style.display = "none";
    //   }
    // }, 500)
    window.location.reload();
    document.querySelector('.unclaimed-amount-policy-container').classList.add('dsp-none');
    document.querySelector('.unclaimed-amount-contain').classList.remove('dsp-none');
  })

});

function hidePolicyDetailsSection() {
  document.querySelector('.unclaimed-amount-policy-container').classList.add('dsp-none');
}

/* calender js functionality */
function calenderInitialization() {
  var inputField = document.getElementById('cal-inp');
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

function categoryDropdownClick() {
  var dropdownOptions = document.querySelectorAll(".dropdown-content");
  if (dropdownOptions.length > 0) {
    dropdownOptions.forEach(function (element) {
      element.addEventListener('click', function (event) {
        let dataSetVar = { ...event.target.closest('li').dataset }
        // console.log(dataSetVar);
        var selectedDropdown = dataSetVar.category;

        /* clear inputs */
        clearInputValues();

        /* change data validation */
        if (selectedDropdown.toLowerCase() == "group") {
          document.querySelector('.unclaimed-amount-sec #policy').setAttribute('data-validation', 'policyNumber');
        } else if (selectedDropdown.toLowerCase() == "retail") {
          document.querySelector('.unclaimed-amount-sec #policy').setAttribute('data-validation', 'policyNumber');
        } else if (selectedDropdown.toLowerCase() == "group-ani") {
          document.querySelector('.unclaimed-amount-sec #policy').setAttribute('data-validation', 'policyNumber');
        } else if (selectedDropdown.toLowerCase() == "retail-ani") {
          document.querySelector('.unclaimed-amount-sec #policy').setAttribute('data-validation', 'policyNumber');
        }
        document.querySelector('.unclaimed-amount-sec #policy').setAttribute("placeholder", dataSetVar.keyplaceholder);
        var spantext = "";
        if (document.querySelector('.unclaimed-amount-sec #policy').parentElement.previousElementSibling.querySelector("p").querySelector("span") != null) {
          spantext = document.querySelector('.unclaimed-amount-sec #policy').parentElement.previousElementSibling.querySelector("p").querySelector("span").innerHTML;
        }
        document.querySelector('.unclaimed-amount-sec #policy').parentElement.previousElementSibling.querySelector("p").innerHTML = dataSetVar.keylabel + "<span class='defaultSpan'>" + spantext + "</span>";
        var spantextdata = "";
        if (document.querySelector('.unclaimed-amount-sec #cal-inp').parentElement.previousElementSibling.querySelector("p").querySelector("span") != null) {
          spantextdata = document.querySelector('.unclaimed-amount-sec #policy').parentElement.previousElementSibling.querySelector("p").querySelector("span").innerHTML;
        }
        document.querySelector('.unclaimed-amount-sec #cal-inp').parentElement.previousElementSibling.querySelector("p").innerHTML = dataSetVar.dateplace + "<span class='defaultSpan'>" + spantextdata + "</span>";
      });
    });
  }
}

/* Login Click */
function loginButtonClickEvent() {
  var loginButton = document.querySelector('.unclaimed-amount-container .unclaimed-amount-btn .unclaimed-cnt');
  if (loginButton) {
    loginButton.addEventListener('click', function (event) {
      var form = $('.unclaimed-amount-container .unclm-form');
      var formvaldation = isFormValid(form);

      document.querySelectorAll(".unclaimed-amount-container .unclm-form input").forEach(function (input) {
        if (input.hasAttribute("data-required")) {
          if (input.value.trim() == "" || input.value == undefined) {
            if (input.getAttribute("data-required") == "no") {
              if (input.classList.contains("error-active")) {
                input.classList.remove("error-active");
                input.nextElementSibling.classList.remove("d-block")
                input.parentElement.querySelector("span").innerText = "";
                input.parentElement.classList.add("valid")
              }
            }
          }
        }
      })
      var validcounter = 0;
      document.querySelectorAll(".unclaimed-amount-container .unclm-form input").forEach(function (input) {
        if (input.parentElement.classList.contains("valid")) {
          validcounter++;
        }
      })

      if (validcounter == document.querySelectorAll(".unclaimed-amount-container .unclm-form input").length) {
        formvaldation = true;
      }

      var inputs = form.find('input:visible');

      // Count the number of non-empty input fields
      var filledCount = 0;

      inputs.each(function () {
        if ($(this).val().trim() !== '') {
          filledCount++;
        }
      });

      // Check if fewer than 2 fields are filled
      if (filledCount < 2) {
        // Show error message
        $('.validation-error').text('Please enter minimum 2 values to get results.');
        formvaldation = false;
      } else {
        $('.validation-error').text('')
        formvaldation = true;
        // Proceed with form submission or other logic
        console.log('Form is valid');
      }

      if (formvaldation) {
        let apiError = document.querySelector('.unclaimed-amount-container .getpolicydetails-error');

        callTokenizationGetUnclaimAmountApi().then(function (access_token) {
          return callGetUnclaimAmountApi(access_token);
        }).then(function (response) {
          /* decrypt response body */
          var responseJson = JSON.parse(aes.decrypt(secretKey, response));
          if (!responseJson.message) {
            let websiteData = responseJson || {}
            renderPolicyDetails(websiteData);
            loginbuttonClick(websiteData[0]?.websiteData.policyNumber, document.querySelector("#cal-inp").value, "", document.querySelector("[data-key=\"category\"] .selectedText").innerText.trim(), "", window.location.href.split("/").pop().split(".")[0].split("#")[0]);
            /*  show policy details container */
            document.querySelector('.unclaimed-amount-policy-container').classList.remove('dsp-none');
            apiError.style.display = 'none';    /* hide error */
            /* Hide Form */
            document.querySelector('.unclaimed-amount-contain').classList.add('dsp-none');
          } else {
            /* Show Form */
            document.querySelector('.unclaimed-amount-contain').classList.remove('dsp-none');
            /* Show Error */
            document.querySelector('.unclaimed-amount-policy-container').classList.add('dsp-none');   /*  hide policy details container */
            apiError.textContent = responseJson.message;
            apiError.style.display = 'block';     /* show error */
          }
        }).catch(function (error) {
          /* Show Form */
          document.querySelector('.unclaimed-amount-contain').classList.remove('dsp-none');
          if (error) {
            document.querySelector('.unclaimed-amount-policy-container').classList.add('dsp-none');   /*  hide policy details container */
            apiError.textContent = error;
            apiError.style.display = 'block';     /* show error */
          }
        });

      }

    });
  }
}

/* Clear Input Values */
function clearInputValues() {
  var inputs = document.querySelectorAll('.unclm-form input');

  if (inputs.length > 0) {
    inputs.forEach(function (eachInput) {
      // Clear the value of each input
      eachInput.value = '';

      // Remove the 'error-active' class if it exists
      if (eachInput.classList.contains("error-active")) {
        eachInput.classList.remove('error-active');
      }

      // Check if the error message exists and clear it
      var errorTextElement = eachInput.closest('.unclaimed-cnt')?.querySelector('.error-txt');
      if (errorTextElement && errorTextElement.innerText.trim() !== '') {
        errorTextElement.innerText = '';  // Clear the error text
      }
    });
  }
  if (document.querySelector(".unclaimed-amount-container .getpolicydetails-error").style.display == 'block') {
    document.querySelector(".unclaimed-amount-container .getpolicydetails-error").innerText = "";
  }
  $('.cross-icon').css('display', 'none')
  $('.unclaimed-amount-container .validation-error').text('')
}


// cross functionality

/* Input cross icon funtionality */
function crossIconFunctionalityEvents() {
  var crossIcons = document.querySelectorAll('.unclm-form .cross-icon');
  var inputFields = document.querySelectorAll('.unclm-form .add-control input');

  if (crossIcons.length > 0) {
    crossIcons.forEach(function (eachCross) {
      eachCross.addEventListener('click', function (event) {
        var inputWrapper = event.target.closest('.add-control');
        inputWrapper.querySelector('input').value = '';
        inputWrapper.querySelector('input').classList.remove('error-active');
        inputWrapper.querySelector('.error-txt').innerText = '';
        eachCross.style.display = "none";

        if (document.querySelector(".unclaimed-amount-container .getpolicydetails-error").style.display == 'block') {
          document.querySelector(".unclaimed-amount-container .getpolicydetails-error").innerText = "";
        }

      });
    });
  }

  if (inputFields.length > 0) {
    inputFields.forEach(function (eachInput) {
      eachInput.addEventListener('input', function (event) {
        var crossIcon = event.target.closest('.add-control').querySelector('.cross-icon');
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
