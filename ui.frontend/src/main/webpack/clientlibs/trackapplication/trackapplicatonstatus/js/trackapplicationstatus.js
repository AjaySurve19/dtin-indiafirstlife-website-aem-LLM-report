import { fileupload } from "../../uploaddocuments/js/uploaddocuments";

document.addEventListener('DOMContentLoaded', function () {
    var uploadBtns = document.querySelectorAll('.upload-btn');
    var hiddenBlocks = document.querySelectorAll('.upload-section');
    var body = document.querySelector('body');


    // Attach a single event handler for all upload buttons
    $(document).on('click', '.upload-btn', function () {
        // Assuming `$(this)` refers to the context where you want to search
        let docName = $(this).prev().find('.document-list li.document-name')
            .map(function () {
                return $(this).text().trim(); // Get text and trim any extra whitespace
            })
            .get(); // Convert jQuery object to an array

        let policyNo = $(this).prev().find('.document-list li.document-name').attr('data-policyno');
        // console.log(docName); // Output the array of names
        $('.adhar-front').html(renderUploadDoc(docName, policyNo));
        fileupload();

        hiddenBlocks.forEach(function (hiddenBlock) {
            hiddenBlock.classList.add('center-upload');
        });
        body.style.overflow = 'hidden';
    });

    // Attach a single event handler for all hidden blocks
    $(document).on('click', '.hidden-block', function (e) {
        if (e.target.classList.contains('hidden-block')) {
            e.target.classList.remove('center-upload');
            body.style.overflow = '';
        }
    });


    $('.trackapplicationstatus').addClass('dsp-none');



    $(document).on('click', '.track-now-btn', function (e) {

        if (($(window).width() < 767)) {

            var $mobileElement = $(this).parents('.policy-status-section').next();

            if ($mobileElement.hasClass('dsp-none')) {
                $(this).find('span').text("Hide");
            } else {
                $(this).find('span').text("Track Now");
            }

            $(this).parents('.policy-status-section').next().toggleClass('dsp-none')

        } else {
            var $parentElement = $(this).parents('.applidata-lists').next();
            var $allNextElements = $('.applidata-lists').next();

            // Check if all elements are hidden
            var allHidden = $allNextElements.toArray().every(function (element) {
                return $(element).hasClass('dsp-none');
            });

            // Close all other elements except the current one
            $allNextElements.not($parentElement).addClass('dsp-none');

            // Toggle the display of the current element
            $parentElement.toggleClass('dsp-none');

            // Apply styling to the current element
            if ($parentElement.hasClass('dsp-none')) {
                $(this).parents('.applino-data').css('background-color', 'unset');
                $(this).css('background-color', 'unset');
                $(this).find('span').text("Track Now");
            } else {
                $('.applino-data').css('background-color', 'unset');
                $('.track-now-btn').css('background-color', 'unset');
                $('.track-now-btn span').text("Track Now");

                $(this).parents('.applino-data').css('background-color', '#FFEFE4');
                $(this).css('background-color', '#FFEFE4');
                $(this).find('span').text("Hide");
            }
        }

    });


    $('.loan-policy-buttons .cancel-buttn').on('click', function () {
        $('.trackapplicationstatus').addClass('dsp-none');
        $('.track-yourlife-section').removeClass('dsp-none');
        $('.trackyourlife').find('input').val('')
        document.querySelectorAll(".applino-data").forEach(function (spantext) {
            //if (spantext.innerHTML.trim() !== '') {
            spantext.outerHTML = '';
            //}
        });
        document.querySelectorAll(".policy-wrap").forEach(function (spantext) {
            //if (spantext.innerHTML.trim() !== '') {
            spantext.innerHTML = '';
            //}
        });
    })
});

function renderUploadDoc(docName, policyNo) {
    const htmlString = `
<div class="input_wrapper">
    <div class="label-wrap">
        <label for="${docName}" class="input_label">${docName}</label>
        <img class="imp-icon" src="/content/dam/ifliwebsite/track-application/imp-icon.svg" alt="">
    </div>
    <div class="input-field__wrapper jsFileInput">
        <p class="input-field upload-file active-state">
            <span>Select File</span>
            <img src="/content/dam/ifliwebsite/icons/upload-black.svg" alt="upload">
        </p>
        <p class="input-field success-file">
            <img src="/content/dam/ifliwebsite/icons/input-file-green.svg" alt="upload">
            <span>Select File</span>
            <img class="input-discard" src="/content/dam/ifliwebsite/icons/input-discard-blue.svg" alt="upload">
        </p>
        <p class="input-field error-file">
            <img src="/content/dam/ifliwebsite/icons/input-file-red.svg" alt="upload">
            <span>Select File</span>
            <img class="input-discard" src="/content/dam/ifliwebsite/icons/input-discard-red.svg" alt="upload">
        </p>
        <input class="input-field hidden-input" type="file" id="${docName}" placeholder="Select File" data-filetype="${docName}" data-policyNo="${policyNo}">
    </div>
</div>`;
    return htmlString;
}