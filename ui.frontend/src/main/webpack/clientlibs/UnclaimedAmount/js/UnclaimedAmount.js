import { callGetPolicyDetailsIdhApi } from './api'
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
        callGetPolicyDetailsIdhApi();
      }
      
    });
  }
  
}