import { isFormValid } from "../../../navigationifl/header/js/validation";
import { giftCityGetOtp, giftCityToken, giftCityVarifyOtp } from "./gift-city-api";

document.addEventListener("DOMContentLoaded", function () {
    otpCursorShift();
});

/* gift  city otp start */
$(".gift-city #giftform .gift-city-login").on("click", function (e) {
    var form = $(this).parent();
    var formvaldation = isFormValid(form);
    if (formvaldation) {
        giftCityToken().then(function (access_token) {
            let email='';
            let policyNo ='';
            if($("#giftform .tracktab-form .wrapper.active").attr("data-tab") == "policyNo"){
                policyNo = $("#giftform .tracktab-form .wrapper.active .appno-input").val();
            }
            else if($("#giftform .tracktab-form .wrapper.active").attr("data-tab") == "emailTab"){
                email = $("#giftform .tracktab-form .wrapper.active .appno-input").val();
            }
            giftCityGetOtp(access_token, email, policyNo).then(function (resp) {
                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }
                let decResp = JSON.parse(aes.decrypt(secretKey,resp.responseJson.response));
                $("#giftverifyotp .loginformcomponent__loginformsubheading .ifl-cp-user-mob").text(decResp.EmailID);
                openOtpPopup();
            });
        });
    }
});

$(".gift-city #giftverifyotp .loginformcomponent__getotpbutton #validate-otp").on("click", function (e) {
    var form = $(this).closest('#giftverifyotp').find('form#login-otp-inputs');
    var formvaldation = isFormValid(form);
    if (formvaldation) {
        giftCityToken().then(function (access_token) {
            let email='';
            let policyNo ='';
            if($("#giftform .tracktab-form .wrapper.active").attr("data-tab") == "policyNo"){
                policyNo = $("#giftform .tracktab-form .wrapper.active .appno-input").val();
                email = $("#giftverifyotp .loginformcomponent__loginformsubheading .ifl-cp-user-mob").text();
            }
            else if($("#giftform .tracktab-form .wrapper.active").attr("data-tab") == "emailTab"){
                email = $("#giftform .tracktab-form .wrapper.active .appno-input").val();
            }
            let otpValue = '';
            document.querySelectorAll('#giftverifyotp .loginformcomponent__enterotp .loginformcomponent__inputcomponent .otp').forEach(function (eachDigitInput) {
                otpValue += eachDigitInput.value;
            });
            giftCityVarifyOtp(access_token, email, policyNo,otpValue).then(function (resp) {
                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }
                console.log(resp);
                let giftCityPolicyLocatorData = JSON.stringify(resp.policyLocator);
                sessionStorage.setItem("giftCityPolicyLocatorData", giftCityPolicyLocatorData);
                let redirectionLink = $("#giftform").attr("data-gift-city-redirection");
                if(redirectionLink){
                    window.location.href = redirectionLink;
                }
            });
        });
        
    }
});
/* gift  city otp end */

/* Gift city otp resend */

$(".gift-city #giftverifyotp .resend-otp").on("click", function (e) {
    $('#giftverifyotp .loginformcomponent__enterotp .loginformcomponent__inputcomponent .otp').val('');
    $('#giftverifyotp .error-txt').text('');
    resetTimer();
    var form = $("#giftform .tracktab-form .wrapper.active");
    var formvaldation = isFormValid(form);
    if (formvaldation) {
        giftCityToken().then(function (access_token) {
            let email='';
            let policyNo ='';
            if($("#giftform .tracktab-form .wrapper.active").attr("data-tab") == "policyNo"){
                policyNo = $("#giftform .tracktab-form .wrapper.active .appno-input").val();
            }
            else if($("#giftform .tracktab-form .wrapper.active").attr("data-tab") == "emailTab"){
                email = $("#giftform .tracktab-form .wrapper.active .appno-input").val();
            }
            giftCityGetOtp(access_token, email, policyNo).then(function (resp) {
                if (document.querySelector('.iflloader-section') != "") {
                    document.querySelector('.iflloader-section').style.display = "none";
                }
                let decResp = JSON.parse(aes.decrypt(secretKey,resp.responseJson.response));
                $("#giftverifyotp .loginformcomponent__loginformsubheading .ifl-cp-user-mob").text(decResp.EmailID);
                openOtpPopup();
            });
        });
    }
});

/* Gift city otp resend */

/* otp cursor shift */
function otpCursorShift() {
    var otpInputs = document.querySelectorAll('#giftverifyotp .loginformcomponent__enterotp .loginformcomponent__inputcomponent .otp');
    if (otpInputs.length > 0) {
        otpInputs.forEach(function (eachOtpInput, index) {
            eachOtpInput.addEventListener('input', function () {
                this.value = this.value.replace(/[^0-9]/g, '').replace(/(\..*?)\..*/g, '$1');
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

const otpPopup = document.getElementById('giftverifyotp');
function openOtpPopup() {
    if (otpPopup) {
        otpPopup.style.display = "block";
        resetTimer();
        document.querySelector("#giftverifyotp .loginformcomponent__enterotp .loginformcomponent__inputcomponent .otp").focus();
        $('#giftform').css("display","none");
    }
}

// Global variable to store timer interval
let timerInterval;

// Function to handle OTP timer
function startOTPTimer() {
    const timerContainer = document.querySelector('.loginformcomponent__otpexpiredheading');
    const timerDisplay = document.querySelector('.loginformcomponent__otpexpiredheading .expired');
    const resendButton = document.querySelector('.error-pop-mobn');

    // Show the timer container and hide the resend button
    showElement(timerContainer);
    hideElement(resendButton);

    // Set initial time for the timer
    let remainingTime = 60;

    // Update the timer display every second
    timerInterval = setInterval(() => {
        updateTimerDisplay(timerDisplay, remainingTime);
        remainingTime--;

        // If time is up, stop the timer and show the resend button
        if (remainingTime < 0) {
            stopTimer();
            hideElement(timerContainer);
            showElement(resendButton);
        }
    }, 1000);
}

// Function to stop the timer
function stopTimer() {
    clearInterval(timerInterval);
}

// Function to reset the timer
function resetTimer() {
    stopTimer(); // Stop the timer if running
    const timerDisplay = document.querySelector('.otp-timer .expired');

    // Reset timer display and start a new timer
    timerDisplay.textContent = 60;
    startOTPTimer();
}

// Function to update the timer display
function updateTimerDisplay(timerDisplay, timeLeft) {
    timerDisplay.textContent = timeLeft;
}
// Function to show an element
function showElement(element) {
    element.classList.remove('dsp-none');
}

// Function to hide an element
function hideElement(element) {
    element.classList.add('dsp-none');
}