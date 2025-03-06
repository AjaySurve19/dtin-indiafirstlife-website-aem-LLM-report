import { isFormValid } from "../../navigationifl/header/js/validation";
import { iflNewsletterSub } from "./analytics";
import { apiNewsletterToken } from "./api";


document.addEventListener('DOMContentLoaded', function () {
    crossIconFunctionalityEvents();
    $('.newsletter-main-container').hide();

    $(".newsletter-main-container .newsletter-form #newsletterFormButton").click(function (elem) {
        var form = this.closest(".newsletter-form");
        var useremail = $(form).find("#nwsltrEmail").val();
        var newsletterValid = isFormValid($(form));
        if (newsletterValid) {
            apiNewsletterToken(useremail);
        }
        iflNewsletterSub(elem);
    });

    let langIdentifier = document.documentElement.lang;

    $('.newsletter-main-container').each(function () {
        if ($(this).data('langidentifier') == langIdentifier) {
            $(this).show();
        }
    })
})

function crossIconFunctionalityEvents() {
    var crossIcons = $('.newsletter-form-wrapper .input_wrapper .right-icon-place');
    var inputFields = $('.newsletter-form-wrapper .input_wrapper input');

    // Event handler for cross icon clicks
    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.input_wrapper');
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
            var crossIcon = inputField.closest('.input_wrapper').find('.right-icon-place');
            if (crossIcon.length) {
                if (inputField.val().trim() !== '') {
                    crossIcon.show();
                } else {
                    crossIcon.hide();
                }
            }
        } else {
            // Hide cross icon for the input field with ID 'dateinput'
            $(event.target).closest('.input_wrapper').find('.right-icon-place').hide();
        }
    });
}
