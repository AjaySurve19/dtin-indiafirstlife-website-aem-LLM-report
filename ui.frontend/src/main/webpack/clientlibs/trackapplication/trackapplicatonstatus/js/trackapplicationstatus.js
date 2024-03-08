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

    $(document).on('click', '.track-now-btn', function () {
        // Toggle the current element

        $(this).parents('.policy-app-status').find('.applino-data ul').next().addClass('dsp-none');
        $('.track-now-btn').find('span').text("Track Now");
        $('.applino-data').css({
            'background-color': 'unset',
        });
        $('.track-now-btn').css({
            'background-color': 'unset',
        });

        $(this).parents('.applidata-lists').next().toggleClass('dsp-none');

        // Apply styling to the current element
        $(this).parents('.applino-data').css({
            'background-color': '#FFEFE4',
        });
        $(this).css({
            'background-color': '#FFEFE4',
        });

        // Toggle button text between "Hide" and "Track Now"
        if ($(this).parents('.applidata-lists').next().hasClass('dsp-none')) {
            $(this).find('span').text("Track Now");
        } else {
            $(this).find('span').text("Hide");
        }
    });



});

