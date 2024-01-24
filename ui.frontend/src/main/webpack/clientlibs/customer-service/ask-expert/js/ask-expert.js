import { isFormValid } from "../../../navigationifl/header/js/validation";
//select gender 
document.addEventListener('DOMContentLoaded', function () {
    genderSelectionEvent();
    bookTimePopupEvent();
});

function genderSelectionEvent() {
    const genderDivs = document.querySelectorAll('.gender div');
    genderDivs.forEach(div => {
        div.addEventListener('click', function () {
            // Remove the 'selected' class from all elements
            genderDivs.forEach(div => {
                div.classList.remove('selected');
            });

            // Add the 'selected' class to the clicked element's parent div
            this.classList.add('selected');

            // Retrieve the selected gender
            const selectedGender = this.textContent.trim().toLowerCase();
            console.log('Selected gender:', selectedGender);
            // Add your logic here, like updating a form field or performing other actions
        });
    });
}

function bookTimePopupEvent() {
    //popup
    const myform = document.getElementById('myForm');
    const popup = document.getElementById('askopenpopup');
    const closeBtn = document.querySelectorAll('.close-popup-icon');
    const timeSlotBtn = document.querySelector('.ask-expert .time-slot');
    if (timeSlotBtn != null) {
        timeSlotBtn.addEventListener('click', function (event) {

            let form = $(this).parent().parent();
            let formvaldation = isFormValid(form);
            event.preventDefault(); // Prevent the default form submission behavior
            if (formvaldation) {
                popup.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Disable scrolling
                $('#air-datepicker-global-container').addClass('z-index-max')
            }


        });
    }
    if (closeBtn.length > 0) {
        closeBtn.forEach(div => {
            div.addEventListener('click', function () {
                popup.style.display = 'none';
                document.body.style.overflow = 'auto'; // Enable scrolling 
                $('#air-datepicker-global-container').removeClass('z-index-max')
            });
        });
    }

    if (popup) {
        popup.addEventListener('click', function (event) {
            if (event.target === popup) {
                popup.style.display = 'none';
                document.body.style.overflow = 'auto'; // Enable scrolling
            }
        });
    }

}
if (document.querySelector('.ask-expert .call-back') != null) {
    document.querySelector('.ask-expert .call-back').addEventListener('click', function (event) {

        var form = $(this).parent().parent();
        var formvaldation = isFormValid(form);
        const thankYouPopup = document.querySelector('.popup-thankyou');
        event.preventDefault();

        if (formvaldation) {
            thankYouPopup.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    });
}

if(document.querySelector(".popup-thankyou") != null){
    document.querySelector(".popup-thankyou").addEventListener('click', function (event) {
        if (event.target === document.querySelector(".popup-thankyou")) {
            document.querySelector(".popup-thankyou").style.display = 'none';
            document.body.style.overflow = 'auto'; // Enable scrolling
        } else if (event.target === document.querySelector(".popup-thankyou-section")) {
            document.querySelector(".popup-thankyou").style.display = 'none';
            document.body.style.overflow = 'auto'; // Enable scrolling
        }
    });
}

