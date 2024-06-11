
import { isOtpFormValid } from "../../navigationifl/header/js/validation";
import { callOtpTokenApi, callValidateOtpApi, callTokenizationApiLeadCreation } from './api';
import { showOtpErrorMessage } from './render';

document.addEventListener("DOMContentLoaded", function () {
  sendOtpButtonClickEvent();
  resendOtpClickEvent();
  closeOtpPopup(); 
  otpCursorShift();

});

/**Generate otp and open otp popup  */
function sendOtpButtonClickEvent() {
  const sendOtpButton = document.querySelector(".otp-btn");
  if (sendOtpButton)
    sendOtpButton.addEventListener("click", function (event) {
      if (document.querySelector(".loan-policy-data #acknowlege") != null) {
        if (document.querySelector(".loan-policy-data #acknowlege").checked == true && document.querySelector(".loan-policy-data #placelap").value != "") {
          event.preventDefault();
          document.querySelector(".surrender-otp-popup #otpfirstfield").focus();
          callOtpTokenApi();
        } else { 
          if (document.querySelector(".loan-policy-data #acknowlege").checked == false) {
            document.querySelector(".loan-policy-data #usercheckbox").innerHTML = "Please accept disclaimer";
          }
          if (document.querySelector(".loan-policy-data #placelap").value=='') { 
            document.querySelector(".loan-policy-data #placeerror").innerHTML="Please enter valid place"
          }
        }
      } else {
        event.preventDefault();
        document.querySelector(".surrender-otp-popup #otpfirstfield").focus();
        callOtpTokenApi();
      }
    });
}

/* OTP Popup Start */
const otpPopup = document.getElementById('popup');
export function openOtpPopup() {
  if (otpPopup) {
    otpPopup.style.display = "block";
    otpTimer();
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
  document.querySelector(".thnku-popup .close-pop").addEventListener('click', function (event) {
    //clearOtpPopup();
    // if (otpPopup.style.display == "block") { 
    //   otpPopup.style.display = 'none';
    // }
    if (document.querySelector(".otppopup .thnku-popup").style.display == "flex") {
      document.querySelector(".otppopup .thnku-popup").style.display = 'none';
    }
    document.body.style.overflow = 'auto';
    //clearDownloadSurrenderForm();
  })

  // document.addEventListener('click', function (event) {
  //   if (!document.querySelector(".thnku-popup .Succes-popup").contains(event.target)) {
  //     // Close the popup or perform any action you want
  //     document.querySelector('.thnku-popup').style.display = "none"; // Assuming 'show' class makes the popup visible
  //   }
  // });
  document.querySelector(".surrender-otp-popup .close-pop").addEventListener('click', function (event) {
      //clearOtpPopup();
      document.querySelector(".download-surrender-form .thnku-popup").style.display = 'none';
      document.body.style.overflow = 'auto';
      clearDownloadSurrenderForm();
  })

  document.querySelector(".surrender-otp-popup .otp-btn .cancel-btn").addEventListener('click', function (event) {
    clearOtpPopup();
    otpPopup.style.display = 'none';
    document.body.style.overflow = 'auto';
    clearDownloadSurrenderForm();
  })
  document.querySelector(".surrender-otp-popup .close-pop .close-btn").addEventListener('click', function (event) {

    clearOtpPopup();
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

export function openThankyouPopup(){
  /* Close Otp popup */
  clearOtpPopup();
  otpPopup.style.display = 'none';
  document.body.style.overflow = 'auto';
  /* open thank you popup */
  var thankYouPopup = document.getElementById("popupreg");
  thankYouPopup.style.display = "flex";
}

/* Resend OTP Click */
function resendOtpClickEvent(){
  var resendOtp = document.querySelector('.surrender-otp-popup .resend-otp');
  if(resendOtp){
    resendOtp.addEventListener('click', function (event) {
      event.preventDefault();
      var otpInputs = document.querySelectorAll('.otp-inputs');
    if (otpInputs.length > 0) {
      otpInputs.forEach(function (eachOtpInput,index) {
        eachOtpInput.value="";
      })}
      callOtpTokenApi();
    })
  }  
}

/* otp cursor shift */
function otpCursorShift() {
  var otpInputs = document.querySelectorAll('.otp-inputs');
  if (otpInputs.length > 0) {
    otpInputs.forEach(function (eachOtpInput,index) {
      eachOtpInput.addEventListener('input', function () {
        this.value = this.value.replace(/[^0-9.]/g, '').replace(/(\..*?)\..*/g, '$1');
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
function clearDownloadSurrenderForm(){
  var inputs = document.querySelectorAll('.loan-policy-data-form input');
  var crossIcons = document.querySelectorAll('.loan-policy-data-form.cross-icon');
  if (inputs.length > 0) {
    inputs.forEach(function (eachInput) {
      eachInput.value = '';
      if (eachInput.classList.contains("error-active")) {
        eachInput.classList.remove('error-active');
      }
      // if (eachInput.closest('.input_wrapper').querySelector('.error-txt') && (eachInput.closest('.input_wrapper').querySelector('.error-txt')).innerText != '') {
      //   (eachInput.closest('.input_wrapper').querySelector('.error-txt')).innerText = '';
      // }
    });
  }

  /* hide cross icons */
  if(crossIcons.length > 0){
    crossIcons.forEach(function (eachIcon) {
      eachIcon.style.display = 'none';  /* Hide the cross image if input is empty */
    })
  }
}

export function otpTimer() {
  // Get the timer element
  var timerElementParent = document.querySelector('.otp-timer');
  var timerElement = document.querySelector('.otp-timer .expired');
  var resendElement = document.querySelector('.error-pop-mob');

  timerElementParent.classList.remove('dsp-none');
  resendElement.classList.add('dsp-none');
  resendElement.classList.remove('dsp-block');

  // Set the initial time
  var timeLeft = 60;

  // Function to update the timer
  function updateTimer() {
    // Update the timer element with the current time left
    timerElement.textContent = timeLeft;

    // Reduce the time left by 1 second
    timeLeft--;

    // If timeLeft is less than 0, stop the timer
    if (timeLeft < 0) {
      clearInterval(timerInterval);
      timerElementParent.classList.add('dsp-none');
      resendElement.classList.add('dsp-block');
    }
  }

  // Call updateTimer function every second
  var timerInterval = setInterval(updateTimer, 1000);
}