import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callTokenizationApiLeadCreation } from "../js/api";
import { selectTimeSlotValidation } from "../../popup/js/popup"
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
              if(  document.querySelector('.iflloader-section')!="")
              {
                  document.querySelector('.iflloader-section').style.display="none";
      
              }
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
        if (document.querySelectorAll(".your-details-container .your-details-data").length ==1 || document.querySelectorAll(".your-details-container .your-details-data")==null || document.querySelectorAll(".your-details-container")[0].style.display=='' ||document.querySelectorAll(".your-details-container")[0].style.display=='none') { 
            if(document.querySelector('.feedback-comment')!=null){
              //remove feedback comment
             document.querySelector('.feedback-comment').value = "";
            }
    
    
            //remove feedback  checkbox
            if( document.querySelector('#vehicle1')!=null){
            var remfeedbackcheck = document.querySelector('#vehicle1');
            remfeedbackcheck.checked = false;}
            if (document.querySelector('.get-back-tab .gender-select .selectedText') != null) {
                //remove feedback dropdown
                document.querySelector('.get-back-tab .gender-select .selectedText').innerHTML = document.querySelector('.get-back-tab .gender-select .selectedText').getAttribute("data-default")
              }
            if(document.querySelector('.get-back-tab .reasonforcall-wrapper .gender-select .selectedText')!=null){
              //remove feedback dropdown
                document.querySelector('.get-back-tab  .reasonforcall-wrapper .gender-select .selectedText').innerHTML=document.querySelector('.get-back-tab .reasonforcall-wrapper .gender-select .selectedText').getAttribute("data-default")
            }
            if(document.querySelector('.getcallback-container .select-concern-catergory .selectedText')!=null){
                  //remove feedback dropdown
                    document.querySelector('.getcallback-container .select-concern-catergory .selectedText').innerHTML=document.querySelector('.getcallback-container .select-concern-catergory .selectedText').getAttribute("data-default")
            }
    
            //remove span value from inactive tabs
            var removespanvalue = document.querySelector('.error-txt');
            removespanvalue.innerHTML = '';
    
            //change btn color
    
    
            //remove input value form inactive tabs
            var removeinputvalue = document.querySelectorAll('.policy-email');
            removeinputvalue.forEach(function (removeElement) {
              removeElement.value = '';
              if (removeElement.classList.contains("error-active")) {
                removeElement.classList.remove('error-active');
              }
            })
            document.querySelector(".calender-wrapper input").value = '';
            if (document.querySelector(".calender-wrapper input").classList.contains("error-active")) {
              document.querySelector(".calender-wrapper input").classList.remove("error-active");
              document.querySelector(".calender-wrapper span").innerHTML = '';
            }
            //remove input cross icon 
            var removecrossicon = document.querySelector('.right-icon-place');
            removecrossicon.style.display = "none";
    
            var letfetchbutton = document.querySelector('.fetch-details-btn')
            letfetchbutton.style.backgroundColor = '#19417A';
            if (document.querySelector('.fetch-details-btn').hasAttribute('disabled')) { 
              document.querySelector('.fetch-details-btn').removeAttribute('disabled')
            }
            /* Hide API Error */
              let apiError = document.querySelector('.getcallback-container .getcustomerdetails-error');
              if (apiError && apiError.style.display == 'block') {
                apiError.style.display = 'none';
              }
              /* hide customer policy details block */
              if (document.querySelector(".hidden-block").style.display == "block") {
                document.querySelector(".hidden-block").style.display = "none";
            }
            var removespanvalue = document.querySelector('.error-txt');
            removespanvalue.innerHTML = '';
  
            var removeinputvalue = document.querySelectorAll('.policy-email');
            removeinputvalue.forEach(function (removeElement) {
                removeElement.value = '';
                if (removeElement.classList.contains("error-active")) {
                removeElement.classList.remove('error-active');
                }
            })
            if (document.querySelectorAll('.addname-value, .dateofbirth') != null) {
              var removeinputvalue = document.querySelectorAll('.addname-value, .dateofbirth');
              removeinputvalue.forEach(function (removeElement) {
                removeElement.value = '';
  
                removeElement.classList.remove('error-active');
                let datecalander = document.getElementById('datecalender');
                datecalander.nextElementSibling.classList.remove('d-block')
                datecalander.nextElementSibling.innerHTML = ""
                datecalander.classList.remove('error-active')
  
                //remove cross icon from inputs
                var removeIcons = document.querySelectorAll('.input_wrapper .right-icon-place');
  
                if (removeIcons.length > 0) {
                  removeIcons.forEach(function (icon) {
                    icon.style.display = 'none';
                  });
                  }
                  var removeIcons = document.querySelectorAll('.getcallback-tab-section .right-icon-place');

                  if (removeIcons.length > 0) {
                    removeIcons.forEach(function (icon) {
                      icon.style.display = 'none';
                    });
                  }
              })
            }
            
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
          var isTimeSlotSelected = selectTimeSlotValidation();
          if(isTimeSlotSelected){
            if ((event.target.closest('.askexpert-open')).getAttribute('data-key') == 'bookSlotButtonBranchLocator') {
                callTokenizationApiLeadCreation(bookCallData);
              }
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
          selectTimeSlotValidation();
          /* document.querySelector(".hidden-block").style.display = "none"; */
        }
      });
    }
  }
