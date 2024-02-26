import { callGetFSurrenderForm } from './api'

$(document).ready(function () {
    // Loop through each dropdown container
    $('.dropdown_container').each(function () {
        // Set the default value to the first option within this dropdown
        var defaultOption = $(this).find('.dropdown_wrap .dropdown-content li:first-child').text();
        $(this).find('.dropdown_wrap .selectedText').text(defaultOption);
    });

    $('.download-buttn').on('click', function (event) {
        callGetFSurrenderForm().then(function (res) {
            console.log(res);
            const base64String = res.byteStream; // Assuming x.byteStream contains the Base64 string representing the PDF data
            downloadPdf(base64String,'surrender_form.pdf');
        })
            .catch(function (error) {
                console.error(error);
            });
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

downloadPdf(base64String, fileName);

