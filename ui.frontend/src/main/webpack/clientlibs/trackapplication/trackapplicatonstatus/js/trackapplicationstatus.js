import { fileupload } from "../../uploaddocuments/js/uploaddocuments";

document.addEventListener('DOMContentLoaded', function () {
    var uploadBtns = document.querySelectorAll('.upload-btn');
    var hiddenBlocks = document.querySelectorAll('.upload-section');
    var body = document.querySelector('body');


    // Attach a single event handler for all upload buttons
    $(document).on('click', '.upload-btn', function () {
        // Assuming `$(this)` refers to the context where you want to search
        let documentList = $(this).prev().find('.document-list li.document-name')
            .map(function () {
                return $(this).text().trim(); // Get text and trim any extra whitespace
            })
            .get(); // Convert jQuery object to an array

        let omniDocValues = $(this).prev().find('.document-list li.document-name')
            .map(function () {
                return $(this).data('omnidoc'); // Get the value of data-omniDoc attribute
            })
            .get(); // Convert the jQuery object to a plain array

        let policyNo = $(this).parent().find('.upload-documents-section').attr('data-policyno');
        // console.log(docName); // Output the array of names
        renderDocumentGroups(documentList, omniDocValues, policyNo);
        fileupload();
        inputFileValidation();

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
        $('.trackyourlife .apierror').text("");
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

function renderUploadDoc(docName, omniDocValues, policyNo) {
    const htmlString = `
<div class="input_wrapper">
    <div class="label-wrap">
        <label for="${omniDocValues}" class="input_label">${docName}</label>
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
        <input class="input-field hidden-input" type="file" id="${omniDocValues}" placeholder="Select File" data-filetype="${omniDocValues}" data-policyNo="${policyNo}">
        <span class="error-txt-file dsp-none">please upload required document</span>
    </div>
</div>`;
    return htmlString;
}

// Function to group and render documents
function renderDocumentGroups(documentList, omniDocValues, policyNo) {
    const container = $('.adharupload-section');
    container.empty(); // Clear existing content

    // Process documents in groups of two
    for (let i = 0; i < documentList.length; i += 2) {
        let groupHtml = '';

        // Generate HTML for the first document in the group
        if (i < documentList.length) {
            groupHtml += renderUploadDoc(documentList[i], omniDocValues[i], policyNo);
        }

        // Generate HTML for the second document in the group
        if (i + 1 < documentList.length) {
            groupHtml += renderUploadDoc(documentList[i + 1], omniDocValues[i + 1], policyNo);
        }

        // Wrap the group HTML in a container and append it
        const groupContainer = `<div class="adhar-front">${groupHtml}</div>`;
        container.append(groupContainer);
    }
}


function inputFileValidation() {
    // Select all file input elements
    let inputFiles = $('input[type="file"].input-field.hidden-input');

    inputFiles.each(function () {
        // Cache the current file input and its next sibling element
        let fileInput = $(this);
        let nextElement = fileInput.next();

        // Attach the change event handler to the file input
        fileInput.on('change', function () {
            // Check if files have been selected
            if (fileInput[0].files.length > 0) {
                $(this).parent().find('.active-state').removeClass('error-active')
                nextElement.addClass('dsp-none').removeClass('dsp-block');
            } else {
                $(this).parent().find('.active-state').addClass('error-active')
                nextElement.addClass('dsp-block').removeClass('dsp-none');
            }
        });
    });
}