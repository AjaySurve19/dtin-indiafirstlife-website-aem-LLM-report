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
  Countrycodematch();
  sortCountryDropDown();
  readMoreCheckbox();

});

function formatAndValidateAmountInput(input) {
    let value = input.value.replace(/[^\d]/g, '');
    value = value.replace(/^0+/, '');
    value = Number(value).toLocaleString('en-IN');
    if (value == '0') {
        value = '';
    }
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


var changelip = document.querySelectorAll(".country-code-input .country-codeinput .dropdown_wrap .dropdown-content li");

changelip.forEach(function(item) {
   
    var country = item.getAttribute('data-country');
    if (country === document.querySelector(".campaign-form-wrapper .defaultcode").value) {
        item.classList.add('active');
        var pElements = document.querySelectorAll(".country-code-input .country-codeinput .dropdown_wrap p");
        pElements.forEach(function(p) {
            p.innerHTML = "+ "+item.getAttribute('data-countrycode')+"";
        });
      const mobNumberInput = document.querySelector('.country-code-input .mobnumber');
  
      if (country === '91') {
        mobNumberInput.setAttribute('minlength', '');
        mobNumberInput.setAttribute('maxlength', '10');
        mobNumberInput.setAttribute('data-validation', 'mobileNo');
  
      } else {
        mobNumberInput.setAttribute('minlength', '3');
        mobNumberInput.setAttribute('maxlength', '15');
        mobNumberInput.setAttribute('data-validation', 'onlynumericMobile');
  
      }
    }
});

function Countrycodematch() {

    const clickcontainer = document.querySelectorAll('.countrycode-dropcont .dropdown-content li')
    const mobNumberInput = document.querySelector('.country-code-input .mobnumber');
  
  clickcontainer.forEach(function (inputvalue) {
    inputvalue.addEventListener('click', function () {
      mobNumberInput.value = '';
      const selectedValue = this.getAttribute("data-countrycode");
      mobNumberInput.classList.remove('error-active');
      // document.querySelector('.country-code-input  span').textContent = ''
  
      if (selectedValue === '91') {
        mobNumberInput.setAttribute('minlength', '');
        mobNumberInput.setAttribute('maxlength', '10');
        mobNumberInput.setAttribute('data-validation', 'mobileNo');
  
      } else {
        mobNumberInput.setAttribute('minlength', '3');
        mobNumberInput.setAttribute('maxlength', '15');
        mobNumberInput.setAttribute('data-validation', 'onlynumericMobile');
  
      }
    });
  })
}

function sortCountryDropDown(){
    const dropdown = document.querySelector('.campaign-form .dropdown-content');

    if (!dropdown) return; 
    const items = Array.from(dropdown.querySelectorAll('li'));

    items.sort((a, b) => {
        const countryA = a.getAttribute('data-country')?.toLowerCase() || '';
        const countryB = b.getAttribute('data-country')?.toLowerCase() || '';
        return countryA.localeCompare(countryB);
    });

    dropdown.innerHTML = "";
    items.forEach(item => dropdown.appendChild(item));
}

var dropdownOptions = document.querySelectorAll(".country-code-input .country-codeinput .dropdown_wrap .dropdown-content");
if (dropdownOptions.length > 0) {
  dropdownOptions.forEach(function (element) {
    var selectedText = element;
    element.addEventListener('click', function (event) {
      var selectedDropdown = event.target.closest('li').innerHTML.trim();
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

        event.currentTarget.classList.remove("dsp-block");
        event.currentTarget.classList.add("dsp-none");
      }
      event.target.closest(".dropdown_container").classList.remove("rotate_img");
    });
  });
}

function readMoreCheckbox() {
  const label = document.querySelector(".checkbox-label");
  const btn = document.querySelector(".read-more-btn-campaign");

  btn.addEventListener("click", function (e) {
    e.preventDefault();
    if (label.classList.contains("collapsed")) {
      label.classList.remove("collapsed");
      btn.textContent = "Read Less";
    } else {
      label.classList.add("collapsed");
      btn.textContent = "Read More";
    }
  });
}
