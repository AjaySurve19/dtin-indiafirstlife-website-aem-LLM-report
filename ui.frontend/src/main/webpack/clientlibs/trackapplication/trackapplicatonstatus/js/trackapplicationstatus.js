$(document).ready(function () {

    $('.track-now-btn').on('click', function () {
        $(this).parents('.applidata-lists').next().toggleClass('dsp-none')
    })

});
