import { callTokenizationGetUnclaimAmountApi, callGetUnclaimAmountApi } from './api'
import { renderPolicyDetails } from './render';
import { isFormValid } from '../../navigationifl/header/js/validation'
// calender-js-start
document.addEventListener('DOMContentLoaded', function () {
  calenderInitialization();
  hidePolicyDetailsSection();
  categoryDropdownClick();
  loginButtonClickEvent();
  crossIconFunctionalityEvents();

  $('#pan').on('input', function() {
    var currentValue = $(this).val();
    $(this).val(currentValue.toUpperCase());
  });

});

function hidePolicyDetailsSection() {
  document.querySelector('.unclaimed-amount-policy-container').classList.add('dsp-none');
}

/* calender js functionality */
function calenderInitialization() {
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
        if (document.querySelector(".ipdate-wrapper input").classList.contains("error-active")) {
          document.querySelector(".ipdate-wrapper input").classList.remove("error-active");
          document.querySelector(".ipdate-wrapper span").innerHTML = '';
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
}

function categoryDropdownClick() {
  var dropdownOptions = document.querySelectorAll(".dropdown-content");
  if (dropdownOptions.length > 0) {
    dropdownOptions.forEach(function (element) {
      element.addEventListener('click', function (event) {
        var selectedDropdown = event.target.textContent;

        /* clear inputs */
        clearInputValues();

        /* change data validation */
        if (selectedDropdown == "Group") {
          document.querySelector('.unclaimed-amount-sec #policy').setAttribute('data-validation', 'groupPolicyNumber');
        }
        if (selectedDropdown == "Retail") {
          document.querySelector('.unclaimed-amount-sec #policy').setAttribute('data-validation', 'policyNumber');
        }
        document.querySelector('.unclaimed-amount-sec #policy').setAttribute("placeholder",event.target.getAttribute("data-keyplaceholder"));
        var spantext = "";
        if(document.querySelector('.unclaimed-amount-sec #policy').parentElement.previousElementSibling.querySelector("p").querySelector("span") != null) {
          spantext=document.querySelector('.unclaimed-amount-sec #policy').parentElement.previousElementSibling.querySelector("p").querySelector("span").innerHTML;
        }
        document.querySelector('.unclaimed-amount-sec #policy').parentElement.previousElementSibling.querySelector("p").innerHTML = event.target.getAttribute("data-keylabel") + "<span class='defaultSpan'>" + spantext + "</span>";
        var spantextdata = "";
        if(document.querySelector('.unclaimed-amount-sec #cal-inp').parentElement.previousElementSibling.querySelector("p").querySelector("span") != null) {
          spantextdata=document.querySelector('.unclaimed-amount-sec #policy').parentElement.previousElementSibling.querySelector("p").querySelector("span").innerHTML;
        }
        document.querySelector('.unclaimed-amount-sec #cal-inp').parentElement.previousElementSibling.querySelector("p").innerHTML = event.target.getAttribute("data-dateplace")+"<span class='defaultSpan'>"+spantextdata+"</span>";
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
      if (formvaldation) {
        let apiError = document.querySelector('.unclaimed-amount-container .getpolicydetails-error');

        callTokenizationGetUnclaimAmountApi().then(function (access_token) {
          return callGetUnclaimAmountApi(access_token);
        }).then(function (response) {
          /* decrypt response body */
          var responseJson = JSON.parse(aes.decrypt(secretKey, response));
          if (!responseJson.message) {
            renderPolicyDetails(responseJson);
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
      eachInput.value = '';
      if (eachInput.classList.contains("error-active")) {
        eachInput.classList.remove('error-active');
      }
      if (eachInput.closest('.unclaimed-cnt').querySelector('.error-txt') && (eachInput.closest('.unclaimed-cnt').querySelector('.error-txt')).innerText != '') {
        (eachInput.closest('.unclaimed-cnt').querySelector('.error-txt')).innerText = '';
      }
    });
  }
  if (document.querySelector(".unclaimed-amount-container .getpolicydetails-error").style.display == 'block') { 
    document.querySelector(".unclaimed-amount-container .getpolicydetails-error").innerText = "";
  }
}


// cross functionality

/* Input cross icon funtionality */
function crossIconFunctionalityEvents(){
  var crossIcons = document.querySelectorAll('.unclm-form .cross-icon');
  var inputFields = document.querySelectorAll('.unclm-form .add-control input');

  if(crossIcons.length > 0){
    crossIcons.forEach(function (eachCross) {
      eachCross.addEventListener('click', function (event) {
        var inputWrapper = event.target.closest('.add-control');
        inputWrapper.querySelector('input').value = '';
        inputWrapper.querySelector('input').classList.remove('error-active');
        inputWrapper.querySelector('.error-txt').innerText = '';
        eachCross.style.display = "none";

        if (document.querySelector(".unclaimed-amount-container .getpolicydetails-error").style.display == 'block') { 
          document.querySelector(".unclaimed-amount-container .getpolicydetails-error").innerText="";
        }
        
      });
    });
  }
  
  if(inputFields.length > 0){
    inputFields.forEach(function (eachInput) {
      eachInput.addEventListener('input', function (event) {
        var crossIcon = event.target.closest('.add-control').querySelector('.cross-icon'); 
        if(crossIcon){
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
