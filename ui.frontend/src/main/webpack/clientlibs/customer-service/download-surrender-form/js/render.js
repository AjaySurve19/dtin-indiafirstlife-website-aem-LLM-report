/* render.js */
export function toUpdateOtpPopup() {
    var MobileNo = document.querySelector('.surrender-form [data-key=MobileNo]')!=null ? document.querySelector('.surrender-form [data-key=MobileNo]').value : JSON.parse(localStorage.getItem("customerPolicyData")).clientDetailsResponse[0].mobileNumber;
    var otpPopup = document.querySelector('.surrender-otp-popup .otp-mobile-number');

    otpPopup.textContent = '+91 ' + MobileNo;
}

export function showOtpErrorMessage(error) {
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