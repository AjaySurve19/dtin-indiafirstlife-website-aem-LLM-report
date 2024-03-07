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


    // $('.trackapplicationstatus').addClass('dsp-none');

    $('.track-now-btn').on('click', function () {
        var parentElement = $(this).closest('.applidata-lists').next();
        parentElement.toggleClass('dsp-none');
        $(this).parents('.policy-app-status .policy-app-status').find('.applino-data').eq(0).css('background-color', '#FFEFE4');
        $(this).parents('.policy-app-status .policy-app-status').find('.track-now-btn').eq(0).css('background-color', '#FFEFE4');

        $(this).parents('.policy-app-status').find('.applidata-lists').eq(0).css({
            'background-color': '#FFEFE4',
            'padding-bottom': '0'
        });
        // Toggle button text between "Hide" and "Track Now"
        if (parentElement.hasClass('dsp-none')) {
            $(this).text("Track Now");
        } else {
            $(this).text("Hide");
        }


    });
   
    

   
    
});

