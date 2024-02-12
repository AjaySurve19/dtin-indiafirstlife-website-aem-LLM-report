/* render.js */
export function toUpdateOtpPopup(){
    var MobileNo = document.querySelector('.surrender-form [data-key=MobileNo]').value;
    var otpPopup = document.querySelector('.surrender-otp-popup .otp-mobile-number');

    otpPopup.textContent = '+91 ' + MobileNo;
}