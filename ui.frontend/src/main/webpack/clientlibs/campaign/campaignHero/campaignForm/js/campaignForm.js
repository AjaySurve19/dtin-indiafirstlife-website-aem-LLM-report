import { isFormValid } from "../../../../navigationifl/header/js/validation";
import { callTokenizationApiIFLI } from "./api";

document.addEventListener('DOMContentLoaded', function () {

    const amountin = document.querySelector('#incomeip[data-validation="onlynumeric"]');

    if (amountin) {
        amountin.addEventListener('input', function (event) {
            formatAndValidateAmountInput(event.currentTarget);
        });
    }

    Array.from($('.dropdown_container.campaign-dropdown:visible li')).forEach(function(eleLi) {
        $(eleLi).on('click', function(event) {
            let curTarget = event.target.closest('li');
            if ($(curTarget).attr('data-value').toLowerCase() == 'select') {
                $(curTarget).parents('.dropdown_container.campaign-dropdown').next().addClass('dsp-block');
                $(curTarget).parents('.dropdown_container.campaign-dropdown').next().text('This field is required');
                $(curTarget).parents('.dropdown_container.campaign-dropdown').addClass('error-active');
            } else {
                $(curTarget).parents('.dropdown_container.campaign-dropdown').next().addClass('dsp-none');
                $(curTarget).parents('.dropdown_container.campaign-dropdown').next().text('');
                $(curTarget).parents('.dropdown_container.campaign-dropdown').removeClass('error-active');
            }
        })
    })

    submitbtnfunctionality();

});

function formatAndValidateAmountInput(input) {
    // Remove all non-numeric characters
    let value = input.value.replace(/[^\d]/g, '');

    // Remove leading zeros
    value = value.replace(/^0+/, '');

    // Convert the value to a number and format it with INR commas
    value = Number(value).toLocaleString('en-IN');
    if (value == '0') {
        value = '';
    }
    // Update the input value
    input.value = value;
}

function submitbtnfunctionality() {
    var submitBtn = document.querySelector("#get-it-now");
    var autherizedMesg = "";

    if (submitBtn) {
        submitBtn.addEventListener("click", function (event) {
            event.preventDefault();
            // giftcitycampaignsubmitNow('','', document.querySelector('.investin-container .mobnumber').value.trim(), document.querySelector('.investin-container .email-input').value.trim(), document.querySelector('.investin-container .dateinput').value.trim(), document.querySelector('.income-education-container .income-wrapper .selectedText ').textContent.trim(), document.querySelector('.education-wrapper  .selectedText ').textContent.trim(), document.querySelector('.occupation-cont  .selectedText ').textContent.trim(), document.querySelector('.gender-container  .active ').textContent.trim(), 'gift city campaign lead form', '')
            var agreeCheckbox = document.querySelector(".error-checkbox");
            var checkbox = document.querySelector("#authoriseId");

            Array.from($('.dropdown_container.campaign-dropdown:visible')).forEach(function (ele) {
                if ($(ele).find('.selectedText').text().toLowerCase() == 'select') {
                    $(ele).next().addClass('dsp-block');
                    $(ele).next().text('This field is required');
                    $(ele).addClass('error-active');
                    formValidation = false;
                } else {
                    $(ele).next().addClass('dsp-none');
                    $(ele).next().text('');
                    $(ele).removeClass('error-active');
                }
            })

            if (!checkbox.checked) {
                // agreeCheckbox.style.display = "block";
                agreeCheckbox.classList.add('dsp-block');
                agreeCheckbox.classList.remove('dsp-none');
            } else {
                // agreeCheckbox.style.display = "none";
                agreeCheckbox.classList.add('dsp-none');
                agreeCheckbox.classList.remove('dsp-block');
            }

            if (checkbox.checked) {

                autherizedMesg = 'Yes Authorized';
            }
            else {
                autherizedMesg = 'Not Authorized';
            }

            var form = $(this).closest(".campaign-form").find(".input-wrapper");
            var formValidation = isFormValid(form);

            if (!checkbox.checked) {
                formValidation = false;
            }

            $('.dropdown_container.campaign-dropdown:visible').each(function() {
                console.log(this.classList.contains('error-active'))
                if (this.classList.contains('error-active')) {
                    formValidation = false;
                }
            });

            if (formValidation) {
                console.log("form is valid");
                if (formValidation) {
                    if (
                        document.querySelector(".iflloader-section") != "" &&
                        document.querySelector(".iflloader-section") != null
                    ) {
                        document.querySelector(".iflloader-section").style.display =
                            "block";
                    }
                }

                callTokenizationApiIFLI(autherizedMesg);
                //  formreset()
                // $('.campaign-form')[0].reset();
                // $('.campaign-form').find('.error-txt').text('')
                // $('.campaign-form').find('.error-txt').removeClass('d-block');
                // $('.campaign-form').find('input').removeClass('error-active');
            }
        });
    }
}


// Select all <li> elements within the dropdown menu
var changelip = document.querySelectorAll(".country-code-input .country-codeinput .dropdown_wrap .dropdown-content li");

// Iterate over each <li> element
changelip.forEach(function(item) {
    // Retrieve the value of the 'data-country' attribute
    var country = item.getAttribute('data-countrycode');
    
    // Check if the value matches "Afghanistan"
    if (country === document.querySelector(".campaign-form-wrapper .defaultcode").value) {
        // Add the 'active' class to the <li> element
        item.classList.add('active');
        // Log the text content of the <li> element
        console.log('Text content of active item:', item.textContent.trim());
        
        // Find all <p> elements inside the specified container
        var pElements = document.querySelectorAll(".country-code-input .country-codeinput .dropdown_wrap p");
        
        // Update each <p> element's innerHTML with the text content of the active <li>
        pElements.forEach(function(p) {
            p.innerHTML = item.innerHTML
        });
    }
    
    // Log the country value
    console.log('country:', country);
});

function Countrycodematch() {

    const selectedText = document.querySelector('.mobile-date-wrapper .no-code-wrapper .selectedText');
    const clickcontainer = document.querySelector('.cout-code')
    const mobNumberInput = document.querySelector('.mobile-date-wrapper .no-code-wrapper .mobnumber ');
  
    clickcontainer.addEventListener('click', function () {
      mobNumberInput.value = '';
      const selectedValue = selectedText.textContent.trim();
      mobNumberInput.classList.remove('error-active');
      document.querySelector('.cont-wrap  span').textContent = ''
  
      if (selectedValue === '+91') {
        mobNumberInput.setAttribute('minlength', '');
        mobNumberInput.setAttribute('maxlength', '10');
        mobNumberInput.setAttribute('data-validation', 'mobileNo');
  
      } else {
        mobNumberInput.setAttribute('minlength', '3');
        mobNumberInput.setAttribute('maxlength', '15');
        mobNumberInput.setAttribute('data-validation', 'onlynumericMobile');
  
      }
    });
  }

var dropdownOptions = document.querySelectorAll(".country-code-input .country-codeinput .dropdown_wrap .dropdown-content");
if (dropdownOptions.length > 0) {
  dropdownOptions.forEach(function (element) {
    var selectedText = element;
    element.addEventListener('click', function (event) {
      var selectedDropdown = event.target.closest('li').innerHTML;
      selectedText.previousElementSibling.innerHTML  = selectedDropdown;
      try {
        if (event.currentTarget.classList.contains("dropdown-content")) {
          if (event.currentTarget.querySelector(".active")) {
            event.currentTarget.querySelector(".active").classList.remove("active");
          }
          if (event.target.tagName == 'LI') {
            event.target.classList.add("active");
          }
          else {
            event.target.parentElement.classList.add("active");
          }
        }
      } catch (error) {
        console.log(error);
      }

      if (event.target.tagName == "A") {
        event.target.parentNode.parentNode.classList.remove("dsp-block");
        event.target.parentNode.parentNode.classList.add("dsp-none");
      } else {

        event.target.parentNode.classList.remove("dsp-block");
        event.target.parentNode.classList.add("dsp-none");
      }
      event.target.closest(".dropdown_container").classList.remove("rotate_img");
    });
  });
}