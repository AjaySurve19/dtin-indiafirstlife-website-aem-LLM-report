
import { isOtpFormValid } from "../../navigationifl/header/js/validation";
import { callOtpTokenApi, callValidateOtpApi, callTokenizationApiLeadCreation } from './api';
import { showOtpErrorMessage } from './render';

document.addEventListener("DOMContentLoaded", function () {
  sendOtpButtonClickEvent();
  resendOtpClickEvent();
  closeOtpPopup(); 
  verifyOtpPopupEvent();  
  otpCursorShift();
  // setupOtpCursorShift
  // crossIconFunctionalityEvents();
});


function sendOtpButtonClickEvent() {
  const sendOtpButton = document.querySelector(".otp-btn");
  if (sendOtpButton)
    sendOtpButton.addEventListener("click", function (event) {
      event.preventDefault();
      callOtpTokenApi();
    });
}

function verifyOtpPopupEvent() {
  var openThankuPopupBtn = document.getElementById("openPopupBtn");
  var closethankuPopupBtn = document.getElementById("closePopupBtn");
  var thankYouPopup = document.getElementById("popupreg");

  /* Open Thank You popup */
  if(openThankuPopupBtn){
    openThankuPopupBtn.addEventListener("click", function () {

      var form = $(this).closest(".sur-frm-wrps");
      var formvaldation = isOtpFormValid(form);

      if(formvaldation){
        callValidateOtpApi()
        .then(function(resp) {
          callTokenizationApiLeadCreation();          
        })
        .catch(function(error) {
          showOtpErrorMessage(error);          
        });
      }else{
        showOtpErrorMessage("Please Enter OTP");
      }   
    });
  }

  /* Close popup thank you popup cross click*/
  if(closethankuPopupBtn){
    closethankuPopupBtn.addEventListener("click", function () {
      thankYouPopup.style.display = "none";
      clearDownloadSurrenderForm();
    });
  }

  /* Close popup if user clicks outside of it */
  if(thankYouPopup){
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
    otpPopup.style.display = 'none';
    document.body.style.overflow = 'auto';
    clearDownloadSurrenderForm();
  })

  // document.querySelector(".download-surrender-form .thnku-popup .close-pop").addEventListener('click', function (event) {
  //     //clearOtpPopup();
  //     document.querySelector(".download-surrender-form .thnku-popup").style.display = 'none';
  //     document.body.style.overflow = 'auto';
  //     clearDownloadSurrenderForm();
  // })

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
      if (eachInput.closest('.input_wrapper').querySelector('.error-txt') && (eachInput.closest('.input_wrapper').querySelector('.error-txt')).innerText != '') {
        (eachInput.closest('.input_wrapper').querySelector('.error-txt')).innerText = '';
      }
    });
  }

  /* hide cross icons */
  if(crossIcons.length > 0){
    crossIcons.forEach(function (eachIcon) {
      eachIcon.style.display = 'none';  /* Hide the cross image if input is empty */
    })
  }
}


// /* Input cross icon funtionality */
// function crossIconFunctionalityEvents(){
//   var crossIcons = document.querySelectorAll('.surrender-form-wrapper .cross-icon');
//   var inputFields = document.querySelectorAll('.surrender-form-wrapper .input_wrapper input');
//   let apiError = document.querySelector('.surrender-form .surrender-form-api-error');

//   if(crossIcons.length > 0){
//     crossIcons.forEach(function (eachCross) {
//       eachCross.addEventListener('click', function (event) {
//         var inputWrapper = event.target.closest('.input_wrapper');
//         inputWrapper.querySelector('input').value = '';
//         inputWrapper.querySelector('input').classList.remove('error-active');
//         inputWrapper.querySelector('.error-txt').innerText = '';
//         eachCross.style.display = "none";

//         if(apiError.textContent != ''){
//           apiError.textContent = '';
//           apiError.style.display = 'none';
//         }
        
//       });
//     });
//   }
  
//   if(inputFields.length > 0){
//     inputFields.forEach(function (eachInput) {
//       eachInput.addEventListener('input', function (event) {
//         var crossIcon = event.target.closest('.input_wrapper').querySelector('.cross-icon'); 
//         if(crossIcon){
//           if (event.target.value.trim() !== '') {      /* Check if the input has a value */
//             crossIcon.style.display = 'block';  /* Display the cross image */
//           } else {
//             crossIcon.style.display = 'none';  /* Hide the cross image if input is empty */
//           }
//         }       
//       });
//     });
//   } 

// }