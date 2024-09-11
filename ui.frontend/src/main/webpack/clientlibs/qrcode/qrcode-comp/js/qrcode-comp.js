import { isFormValid } from "../../../navigationifl/header/js/validation";
import { ifscCodeDetails, ifscCodeToken, lmsLeadCreation, qrBranchFn } from "./api";

document.addEventListener('DOMContentLoaded', function () {
    crossIconFunctionalityEvents();
    submitbtnfunctionality();

    let ifscCodeEle = document.getElementById('ifscCode');
    ifscCodeEle.addEventListener('click', function (event) {
        let value = event.target.value;

        if (value.length > 10) {
            ifscCodeToken().then(function (access_token) {
                ifscCodeDetails(access_token, value).then(function (res) {
                    console.log(res);
                    let branchCode = res.branchCode;
                    qrBranchFn(branchCode).then(function (res) {
                        console.log(res);
                    }).catch(function (err) {
                        console.error(err);
                    });
                })
            }).catch(function (err) {
                console.error(err);
            });
        } else {
            console.log('ifsc code value not valid');
        }
    })
});


function submitbtnfunctionality() {
    var submitBtn = document.querySelector("#qrcode-submit");

    if (submitBtn) {
        submitBtn.addEventListener("click", function (event) {
            event.preventDefault();
            // Validate dropdowns
            $('.dropdown_container.qrcodeform-dropdown:visible').each(function () {
                var selectedText = $(this).find('.selectedText').text().toLowerCase();
                var nextElement = $(this).next();

                if (selectedText === 'select') {
                    nextElement.addClass('dsp-block').text('this field is required');
                    $(this).addClass('error-active');
                } else {
                    nextElement.addClass('dsp-none').text('');
                    $(this).removeClass('error-active');
                }
            });

            // Validate form inputs
            var form = $(this).closest(".qrcode-form").find(".input-wrapper");
            var formValidation = isFormValid(form);

            if (formValidation) {
                console.log("form is valid");
                var ifLoaderSection = document.querySelector(".iflloader-section");

                if (ifLoaderSection) {
                    ifLoaderSection.style.display = "block";
                }

                // API CALL WILL BE HERE
                let formEle = document.querySelector('.qrcode-form');
                lmsLeadCreation(formEle).then(function (res) {
                    console.log(res);
                }).catch(function (e) {
                    console.error(e)
                })
                // API CALL WILL BE HERE
            }
        });
    }
}

function crossIconFunctionalityEvents() {
    var crossIcons = $('.input-div .right-icon-place');
    var inputFields = $('.input-div input');

    // Event handler for cross icon clicks
    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.input-div');
        var inputField = inputWrapper.find('input');

        // Check if the input field's ID is 'dateinput'
        if (inputField.attr('id') !== 'dateinput') {
            inputField.val('');
            inputField.removeClass('error-active');
            inputWrapper.find('.error-txt').text('');
            $(this).hide();
        }
    });

    // Event handler for input changes
    inputFields.on('input', function (event) {
        var inputField = $(event.target);

        // Check if the input field's ID is 'dateinput'
        if (inputField.attr('id') !== 'dateinput') {
            var crossIcon = inputField.closest('.input-div').find('.right-icon-place');
            if (crossIcon.length) {
                if (inputField.val().trim() !== '') {
                    crossIcon.show();
                } else {
                    crossIcon.hide();
                }
            }
        } else {
            // Hide cross icon for the input field with ID 'dateinput'
            $(event.target).closest('.input-div').find('.right-icon-place').hide();
        }
    });
}