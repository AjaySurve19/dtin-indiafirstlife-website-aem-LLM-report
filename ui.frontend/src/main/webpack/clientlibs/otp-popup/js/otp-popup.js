
import { isFormValid, isOtpFormValid } from "../../navigationifl/header/js/validation";
import { callTokenizationGetCustomerDetails, callOtpTokenApi, callValidateOtpApi, callTokenizationApiLeadCreation } from './api';
import { showOtpErrorMessage } from './render';

document.addEventListener("DOMContentLoaded", function () {
  sendOtpButtonClickEvent();
  resendOtpClickEvent();
  closeOtpPopup();
  verifyOtpPopupEvent();
});


/* Click Events */
function sendOtpButtonClickEvent() {
  const sendOtpButton = document.querySelector(".otp-btn");
  if (sendOtpButton)
    sendOtpButton.addEventListener("click", function (event) {
      event.preventDefault();

      var form = $(this).closest("form");
      var formvaldation = isFormValid(form);

      if(formvaldation){
        callTokenizationGetCustomerDetails()
          .then(function(resp) {
              // console.log('Tokenization and customer details retrieval successful');
          })
          .catch(function(error) {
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
    document.body.style.overflow = "hidden";  /* Disable scrolling */
  }
}

/* OTP popup outside Click close popup Start */
function closeOtpPopup() {  
  if (otpPopup) {
    otpPopup.addEventListener('click', function (event) {
          if (event.target === otpPopup) {
              clearOtpPopup();
              otpPopup.style.display = 'none';
              document.body.style.overflow = 'auto';  /* Enable scrolling */

              clearDownloadSurrenderForm();
          }
      });
  }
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

/* clear form fields */
function clearDownloadSurrenderForm(){
  var inputs = document.querySelectorAll('.surrender-form input');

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
}