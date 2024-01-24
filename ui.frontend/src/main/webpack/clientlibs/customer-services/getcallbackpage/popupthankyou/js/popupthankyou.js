// after selecting time slot display thank you popup
/* document.addEventListener('DOMContentLoaded', function() {
    const bookNowBtn = document.getElementById('book-now-btn');
    const closeThankYouBtn = document.getElementById('close-thank-you');
    const thankYouPopup = document.querySelector('.popup-thankyou');
    const bookNowPopup = document.getElementById('askopenpopup');

    bookNowBtn.addEventListener('click', function (event) {
        event.preventDefault();
        if (!$(this).parent().find('input').hasClass('error-active')) {
            bookNowPopup.style.display = 'none';
            thankYouPopup.style.display = 'block';
            document.body.style.overflow = 'hidden';
        } else {
            bookNowPopup.style.display = 'block';
        }
    });

    closeThankYouBtn.addEventListener('click', function () {
        thankYouPopup.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
});  */

