import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callGetFSurrenderForm } from './api'

$(document).ready(function () {

    const closeThankYouBtn = document.querySelectorAll('.cross-img-popup');
    const thankYouPopup = document.querySelector('.popup-thankyou');
    if (closeThankYouBtn) {
        closeThankYouBtn.forEach(function (btn) {
            btn.addEventListener('click', function () {
                thankYouPopup.style.display = "none";
                document.querySelector(".pmjjby-banner-form #cal-inp").value = "";
                document.querySelector(".pmjjby-banner-form .register-wrapper input").value = "";
                document.body.style.overflow = 'auto';
            })
        })
    }
    if (document.querySelector(".popup-thankyou") != null) {
        document.querySelector(".popup-thankyou").addEventListener('click', function (event) {
            if (event.target === document.querySelector(".popup-thankyou")) {
                thankYouPopup.style.display = 'none';
                document.body.style.overflow = 'auto'; // Enable scrolling
            } else if (event.target === document.querySelector(".popup-thankyou-section")) {
                thankYouPopup.style.display = 'none';
                document.body.style.overflow = 'auto'; // Enable scrolling
            }
            document.querySelector(".pmjjby-banner-form #cal-inp").value = "";
            document.querySelector(".pmjjby-banner-form .register-wrapper input").value = "";
        })
    }
    // Loop through each dropdown container
    $('.dropdown_container').each(function () {
        // Set the default value to the first option within this dropdown
        var defaultOption = $(this).find('.dropdown_wrap .dropdown-content li:first-child').text();
        $(this).find('.dropdown_wrap .selectedText').text(defaultOption);
    });

    Array.from($('#numberType .dropdown_wrap ul li')).forEach(function (ele) {
        if ($(ele).text().trim() == $('#numberType .selectedText').text().trim()) {
            // console.log($(ele));
            $('#numberType .input_label').addClass('dsp-none');
        }
    })

    $('#numberType .dropdown_wrap ul li').on('click', function (e) {
        $('.label label').addClass('dsp-none');
        $(`.${$(this).attr('value')}`).removeClass('dsp-none');
        let eleID = $(`.${$(this).attr('value')}`).attr('id');
        $('.register-wrapper input').addClass('dsp-none');
        $(`.register-wrapper #${eleID}`).removeClass('dsp-none');
        $(`.register-wrapper #${eleID}`).val('');
        $(`.register-wrapper .error-txt`).removeClass('d-block');
        $(`.register-wrapper #${eleID}`).removeClass('error-active');
        $(`.register-wrapper .error-txt`).html('');
    })

    $('.download-buttn').on('click', function (event) {

        var form = $(this).parents('.left_side_inputs');
        var formvaldation = isFormValid(form);
        if (formvaldation) {

            callGetFSurrenderForm().then(function (res) {
                // console.log(res);
                if (res.code == 200 && res.message.toLowerCase() == "success") {
                    const base64String = res.byteStream; // Assuming x.byteStream contains the Base64 string representing the PDF data
                    $('.error2-txt').remove();
                    if (document.querySelector('.iflloader-section') != "") {
                        document.querySelector('.iflloader-section').style.display = "none";

                    }
                    document.querySelector('.popup-thankyou').style.display = 'block';
                    document.body.style.overflow = 'hidden';
                    downloadPdf(base64String, 'PMJJBY_COI_form.pdf');
                } else {
                    console.log('Error');
                    if (document.querySelector('.iflloader-section') != "") {
                        document.querySelector('.iflloader-section').style.display = "none";

                    }
                    document.querySelector('.popup-thankyou').style.display = 'none';
                    // Check if any error messages with class 'error2-txt' exist
                    var existingErrorMessages = $('.error2-txt');

                    if (existingErrorMessages.length > 1) {
                        // If more than one error message exists, remove all except one
                        existingErrorMessages.slice(1).remove();
                    } else if (existingErrorMessages.length === 0) {
                        // If no error messages exist, append the error message
                        $('.pmjjby-banner-subheading').after(`<span class="error2-txt">${res?.eoorM}</span>`);
                    }
                }
            }).catch(function (error) {
                console.error(error);
            });
        }

    });

    crossIconFunctionalityEvents();
});

function downloadPdf(base64String, fileName) {
    // Convert Base64 string to Uint8Array
    const byteCharacters = atob(base64String);
    const byteArray = new Uint8Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteArray[i] = byteCharacters.charCodeAt(i);
    }

    // Create a Blob from the Uint8Array
    const blob = new Blob([byteArray], { type: 'application/pdf' });

    // Create a URL representing the PDF
    const pdfUrl = URL.createObjectURL(blob);

    // Create a temporary anchor element
    const anchor = document.createElement('a');
    anchor.href = pdfUrl;
    anchor.download = fileName; // Set the filename for the downloaded file

    // Trigger a click event on the anchor element to initiate download
    anchor.click();

    // Cleanup when URL is no longer needed
    URL.revokeObjectURL(pdfUrl);
}

function crossIconFunctionalityEvents() {
    var crossIcons = $('.register-wrapper .right-icon-place');
    var inputFields = $('.register-wrapper input');

    crossIcons.on('click', function (event) {
        var inputWrapper = $(event.target).closest('.register-wrapper');
        inputWrapper.find('input').val('');
        inputWrapper.find('input').removeClass('error-active');
        inputWrapper.find('.error-txt').text('');
        $(this).hide();
    });

    inputFields.on('input', function (event) {
        var crossIcon = $(event.target).closest('.register-wrapper').find('.right-icon-place');
        if (crossIcon.length) {
            if ($(event.target).val().trim() !== '') {
                crossIcon.show();
            } else {
                crossIcon.hide();
            }
        }
    });

}
