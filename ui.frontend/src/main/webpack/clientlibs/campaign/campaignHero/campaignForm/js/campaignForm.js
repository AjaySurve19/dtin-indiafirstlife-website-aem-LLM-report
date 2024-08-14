import { isFormValid } from "../../../../navigationifl/header/js/validation";
import { callTokenizationApiIFLI } from "./api";

document.addEventListener('DOMContentLoaded', function () {

    const amountin = document.querySelector('#incomeip[data-validation="onlynumeric"]');

    if (amountin) {
        amountin.addEventListener('input', function (event) {
            formatAndValidateAmountInput(event.currentTarget);
        });
    }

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

            if (!checkbox.checked) {
                agreeCheckbox.style.display = "block";
            } else {
                agreeCheckbox.style.display = "none";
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