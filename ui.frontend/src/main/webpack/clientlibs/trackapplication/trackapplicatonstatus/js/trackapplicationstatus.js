document.addEventListener('DOMContentLoaded', function () {
    var uploadBtn = document.querySelector('.upload-btn');
    var hiddenBlock = document.querySelector('.upload-section');

    uploadBtn.addEventListener('click', function () {
        hiddenBlock.classList.add('center-upload');
    });

    hiddenBlock.addEventListener('click', function (event) {
        if (event.target === hiddenBlock) {
            hiddenBlock.classList.remove('center-upload');
        }
    });


    // $('.trackapplicationstatus').addClass('dsp-none');
    $('.track-now-btn').on('click', function () {
        var parentElement = $(this).closest('.applidata-lists').next();
        parentElement.toggleClass('dsp-none');
        $(this).parents('.policy-app-status').find('.applino-data').eq(0).css('background-color', '#FFEFE4');
        $(this).parents('.policy-app-status').find('.track-now-btn').eq(0).css('background-color', '#FFEFE4');

        $(this).parents('.policy-app-status').find('.applidata-lists').eq(0).css({
            'background-color': '#FFEFE4',
            'padding-bottom': '0'
        });
        




    });
    
    
});

