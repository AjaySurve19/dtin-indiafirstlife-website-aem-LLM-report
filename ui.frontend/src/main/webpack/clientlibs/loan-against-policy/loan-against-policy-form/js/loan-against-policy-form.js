import { isFormValid,isOtpFormValid} from '../../../navigationifl/header/js/validation'
import {callTokenizationLoanAgainstPolicyApi,websiteotp} from './api'
import {callValidateOtpApi} from  "./api"

document.addEventListener('DOMContentLoaded', function () {
    crossIconFunctionalityEvents();
    dobCalenderInitialization();
    showHideDetailsOfForm();
    verifyOtpLoanAgainst();
  });

// cross functionality

/* Input cross icon funtionality */
function crossIconFunctionalityEvents(){
    var crossIcons = document.querySelectorAll('.left_side_wrapper .cross-icon');
    var inputFields = document.querySelectorAll('.left_side_wrapper .input-field-wrapper input');
  
    if(crossIcons.length > 0){
      crossIcons.forEach(function (eachCross) {
        eachCross.addEventListener('click', function (event) {
          var inputWrapper = event.target.closest('.input-field-wrapper');
          inputWrapper.querySelector('input').value = '';
          inputWrapper.querySelector('input').classList.remove('error-active');
          inputWrapper.querySelector('.error-txt').innerText = '';
          eachCross.style.display = "none";
  
          if(document.querySelector(".loan-against-policy-form-cont .getpolicydetails-error").textContent != ''){
            document.querySelector(".loan-against-policy-form-cont .getpolicydetails-error").textContent = '';
            //apiError.style.display = 'none';
          }
          
        });
      });
    }
    
    if(inputFields.length > 0){
      inputFields.forEach(function (eachInput) {
        eachInput.addEventListener('input', function (event) {
          var crossIcon = event.target.closest('.input-field-wrapper').querySelector('.cross-icon'); 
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

/* DOB calender Initialization */
function dobCalenderInitialization() {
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
         /* buttons: ['today', 'clear'], */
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
  }

// to show and hide the form details on click of login Button and cancel button 
 function showHideDetailsOfForm() {
    let logInBtn = document.querySelector(".login-buttn");
    let formDetails = document.querySelector(".loan-policy-data-cont");
    let cancelBtn= document.querySelector(".cancel-buttn");
    let formWithLoginButton =document.querySelector(".loan-against-policy-cont");

    logInBtn.addEventListener('click',function(){
        var form = $(".left_side_inputs");
        var formvaldation = isFormValid(form);
        document.querySelector(".loan-against-policy-form-cont .getpolicydetails-error").innerHTML='';
        if(formvaldation){
          if(document.querySelector('.iflloader-section')!='' && document.querySelector('.iflloader-section')!=null)
          {
            document.querySelector('.iflloader-section').style.display="block";
    
          }
            
            callTokenizationLoanAgainstPolicyApi();
        }
    });
    cancelBtn.addEventListener('click',function(){
        formDetails.style.display = "none";
        formWithLoginButton.style.display ="block";
    });
 }

//Verify OTP Functionality willl check otp and hit api 
function verifyOtpLoanAgainst() {
  var openThankuPopupBtn = document.getElementById("openPopupBtn");
  /* Open Thank You popup */
  if(openThankuPopupBtn){
    openThankuPopupBtn.addEventListener("click", function () {

      var form = $(this).closest(".sur-frm-wrps");
      var formvaldation = isOtpFormValid(form);
      if(formvaldation){

        // if(document.querySelector('.iflloader-section')!='' && document.querySelector('.iflloader-section')!=null)
        // {
        //   document.querySelector('.iflloader-section').style.display="block";
  
        // }
        callValidateOtpApi()
        .then(function(resp) {
          websiteotp();          
        })
        .catch(function(error) {
          showOtpErrorMessage(error);          
        });
      }else{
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

  if(otpInputs.length > 0){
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
  var otpPopup=document.getElementById('popup');
  /* Close Otp popup */
  clearOtpPopup();
  otpPopup.style.display = 'none';
  document.body.style.overflow = 'auto';
  /* open thank you popup */
  var thankYouPopup = document.getElementById("popupreg");
  thankYouPopup.style.display = "flex";
}
function clearOtpPopup(){
  var otpPopupInputs = document.querySelectorAll('.otp-validation input');
  var apiError = document.querySelector('.otp-validation .api-error');
  if (otpPopupInputs.length > 0) {
      otpPopupInputs.forEach(function (eachInput) {
          eachInput.value = '';
          if(eachInput.classList.contains('error-active')){
            eachInput.classList.remove('error-active');
          }          
      });
  }

  if(apiError){
      apiError.innerText = '';
  }
}