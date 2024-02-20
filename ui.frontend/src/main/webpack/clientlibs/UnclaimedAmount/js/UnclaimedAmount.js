import { callGetPolicyDetailsIdhApi } from './api'
import { renderPolicyDetails } from './render';
import { isFormValid } from '../../navigationifl/header/js/validation'
// calender-js-start
document.addEventListener('DOMContentLoaded', function () {
  calenderInitialization();
  hidePolicyDetailsSection();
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


//calender js functionality
function calenderInitialization(){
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
        if (document.querySelector(".calender-wrapper input").classList.contains("error-active")) {
          document.querySelector(".calender-wrapper input").classList.remove("error-active");
          document.querySelector(".calender-wrapper span").innerHTML = '';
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
