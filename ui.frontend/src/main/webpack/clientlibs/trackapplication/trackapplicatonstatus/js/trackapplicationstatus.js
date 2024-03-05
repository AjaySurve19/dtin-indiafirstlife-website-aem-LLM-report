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
        $(this).parents('.applidata-lists').next().toggleClass('dsp-none')
    })
});

