import { callGetPolicyDetailsIdhApi } from './api'
import { renderPolicyDetails } from './render';
import { isFormValid } from '../../navigationifl/header/js/validation'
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

document.addEventListener('DOMContentLoaded', function () {
  hidePolicyDetailsSection();
  displayDatePickerIfBrowserDoesNotSupportDateType();
  loginButtonClickEvent();
});

function hidePolicyDetailsSection(){
  document.querySelector('.unclaimed-amount-policy-container').classList.add('dsp-none');
}
// calender - js2 - end;
/* Login Click */
function loginButtonClickEvent(){
  var loginButton = document.querySelector('.unclaimed-amount-container .unclaimed-amount-btn .unclaimed-cnt');
  if(loginButton){
    loginButton.addEventListener('click', function (event) {
      var form = $('.unclaimed-amount-container .unclm-form');
      var formvaldation = isFormValid(form);
      if(formvaldation){
        let apiError = document.querySelector('.unclaimed-amount-container .getpolicydetails-error');
        callGetPolicyDetailsIdhApi().then(function(resp) {
          document.querySelector('.unclaimed-amount-policy-container').classList.remove('dsp-none');
          apiError.style.display = 'none';
          renderPolicyDetails(resp);
        }).catch(function(error) {
          if (error) {
            document.querySelector('.unclaimed-amount-policy-container').classList.add('dsp-none');
            apiError.textContent = error;
            apiError.style.display = 'block';
          }
        });
      }
      
    });
  }
  
}