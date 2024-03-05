$(document).ready(function () {

    $('.trackapplicationstatus').addClass('dsp-none');

    $('.track-now-btn').on('click', function () {
        $(this).parents('.applidata-lists').next().toggleClass('dsp-none')
    })

});
