$(document).ready(function () {

    $('.inner-tablinks:first').addClass('activeTab');
    $('.menuTab__section .tabcontent:first').removeClass('dsp-none');
    $('.menuTab__section .tabcontent:first').addClass('dsp-flex');

    $('.inner-tablinks').click(function () {
        var tabId = $(this).attr('data-tab');

        // Hide all tab contents
        $('.menuTab__section .tabcontent').addClass('dsp-none');
        $('.menuTab__section .tabcontent').removeClass('dsp-flex');

        // Remove 'activeTab' class from all tab buttons
        $('.inner-tablinks').removeClass('activeTab');

        // Show the clicked tab content
        $('#' + tabId).removeClass('dsp-none');
        $('#' + tabId).addClass('dsp-flex');

        // Add 'activeTab' class to the clicked tab button
        $(this).addClass('activeTab');
    });
});