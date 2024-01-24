import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callTokenizationApiLeadCreation } from "../js/api";
//select gender 
document.addEventListener('DOMContentLoaded', function () {
    genderSelectionEvent();
    bookTimePopupEvent();
    branchLocatorBookCallClick();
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
                popup.setAttribute('data-key', event.target.getAttribute("data-key"));
                popup.style.display = 'block';
                document.body.style.overflow = 'hidden'; // Disable scrolling
                $('#air-datepicker-global-container').addClass('z-index-max')
            }


        });
    }

    /* Commented as added in popup.js */
/*     if (closeBtn.length > 0) {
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
    } */

}
if (document.querySelector('.ask-expert .call-back') != null) {
    document.querySelector('.ask-expert .call-back').addEventListener('click', function (event) {

        var form = $(this).parent().parent();
        var formvaldation = isFormValid(form);
        const thankYouPopup = document.querySelector('.popup-thankyou');
        event.preventDefault();

        if (formvaldation) {
            callTokenizationApiLeadCreation();
            /* thankYouPopup.style.display = 'block';
            document.body.style.overflow = 'hidden'; */
        }
    });
}

/* Open Thank You Pop up on Lead creation success */
export function openThankYouPopup() {
    document.querySelector('.popup-thankyou').style.display = 'block';
    document.body.style.overflow = 'hidden';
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

function branchLocatorBookCallClick() {
    let bookCallButton = document.querySelector('.askexpert-open #book-now-btn');
    if (bookCallButton) {
      bookCallButton.addEventListener('click', function (event) {
        var form = $(event.target).closest('.askexpert-open').find('form');
        var bookCallData = event;
  
        var formValidation = isFormValid(form);
        if (formValidation) {
          if ((event.target.closest('.askexpert-open')).getAttribute('data-key') == 'bookSlotButtonBranchLocator') {
            callTokenizationApiLeadCreation(bookCallData);
          }
        } else {
          form.find(".datecal-wrapper input").each(function () {
            if (this.classList.contains("dsp-none") && this.classList.contains("error-active")) {
              this.classList.remove("error-active")
            }
            if (form.find(".datecal-wrapper .error-txt").text() != '' && (!this.classList.contains("dsp-none"))) {
              this.classList.add("error-active")
            }
  
          });
          var count = 0;
          document.querySelectorAll('.book-slot .bookTime').forEach(function (div) {
            if (div.classList.contains("select")) {
              count++;
            }
          });
          if (count == 0) {
            document.querySelector(".ask-popup .bookslot-error").innerText = "Please select the time slot";
          }
          /* document.querySelector(".hidden-block").style.display = "none"; */
        }
      });
    }
  }
