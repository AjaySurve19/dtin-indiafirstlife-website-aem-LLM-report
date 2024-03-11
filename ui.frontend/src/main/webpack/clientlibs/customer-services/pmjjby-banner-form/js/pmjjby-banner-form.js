import { isFormValid } from "../../../navigationifl/header/js/validation";
import { callGetFSurrenderForm } from './api'

$(document).ready(function () {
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
            $(`.${$(ele).attr('value')}`).removeClass('dsp-none');
        }
    })

    $('#numberType .dropdown_wrap ul li').on('click', function (e) {
        $('.label label').addClass('dsp-none');
        $(`.${$(this).attr('value')}`).removeClass('dsp-none');
    })

    $('.download-buttn').on('click', function (event) {

        var form = $(this).parents('.left_side_inputs');
        var formvaldation = isFormValid(form);
        if (formvaldation) {

            callGetFSurrenderForm().then(function (res) {
                // console.log(res);
                if (res.code == 200 && res.message.toLowerCase() == "success") {
                    const base64String = res.byteStream; // Assuming x.byteStream contains the Base64 string representing the PDF data
                    $('.popup-thankyou').css('display', 'block');
                    downloadPdf(base64String, 'surrender_form.pdf');
                } else {
                    console.log('Error');
                }
            }).catch(function (error) {
                console.error(error);
            });
        }

    });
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

