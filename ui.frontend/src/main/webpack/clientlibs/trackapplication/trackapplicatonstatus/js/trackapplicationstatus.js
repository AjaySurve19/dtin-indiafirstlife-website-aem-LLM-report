document.addEventListener('DOMContentLoaded', function () {
    var uploadBtns = document.querySelectorAll('.upload-btn');
    var hiddenBlocks = document.querySelectorAll('.upload-section');
    var body = document.querySelector('body');

    uploadBtns.forEach(function (uploadBtn) {
        uploadBtn.addEventListener('click', function () {
            hiddenBlocks.forEach(function (hiddenBlock) {
                hiddenBlock.classList.add('center-upload');
            });
            body.style.overflow = 'hidden';
        });
    });

    hiddenBlocks.forEach(function (hiddenBlock) {
        hiddenBlock.addEventListener('click', function (event) {
            if (event.target === hiddenBlock) {
                hiddenBlock.classList.remove('center-upload');
                body.style.overflow = '';
            }
        });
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

