// after selecting time slot display thank you popup
/* document.addEventListener('DOMContentLoaded', function() {
    const bookNowBtn = document.getElementById('book-now-btn');
    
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


function resetFormAndSelectFirstGender() {
    const myform = document.querySelector('.ask-expert #myForm');
    const firstGenderOption = document.querySelector('#myForm .gender-opt .gender div:first-child');
    const selectedGenderOption = document.querySelector('#myForm .gender-opt .selected');
    if (myform != null) {
        // Reset the form
        myform.reset();

        // Reset gender selection
        if (!selectedGenderOption || selectedGenderOption !== firstGenderOption) {
            if (selectedGenderOption) {
                selectedGenderOption.classList.remove('selected');
            }
            firstGenderOption.classList.add('selected');
        }

        // Reset cross icons
        $('#myForm .right-icon-place').hide();
    }
    if ($('#caldate-timeSlot').length > 0) {
        $('#caldate-timeSlot').val(formatDate(new Date()));
      }
}
document.querySelector(".popup-thankyou")?.addEventListener('click', function (event) {
    resetFormAndSelectFirstGender();
})
const closeThankYouBtn = document.querySelector('.cross-img-wrapper #close-thank-you');
closeThankYouBtn.addEventListener('click', resetFormAndSelectFirstGender);

const closePopup = document.querySelectorAll('.popup-wrapper .close-popup-icon');
closePopup.forEach(function(closePopup){
    closePopup.addEventListener('click', resetFormAndSelectFirstGender);
});

const clospopupshadowline = document.querySelector('.mob-img-wrapper #close-thank-you');
clospopupshadowline.addEventListener('click', resetFormAndSelectFirstGender);

const clospopupssline = document.querySelectorAll('.mobtab-img-wrapper .close-popup-icon');
clospopupssline.forEach(function(clospopupssline){
    clospopupssline.addEventListener('click', resetFormAndSelectFirstGender);
});

function formatDate(date) {
    var day = date.getDate();
    var month = date.getMonth() + 1;
    var year = date.getFullYear();
  
    // Ensure two digits for day and month
    day = day < 10 ? '0' + day : day;
    month = month < 10 ? '0' + month : month;
  
    return day + '/' + month + '/' + year;
  }