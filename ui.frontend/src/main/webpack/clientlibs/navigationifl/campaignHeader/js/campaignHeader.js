import { headerctaClick } from "../../../analytics/js/data-layer";

document.addEventListener('DOMContentLoaded', function () {
    $('.campaign-header-button').on('click', function (event) {
        event.preventDefault();

        // Get the ID of the closest .cmp-teaser
        var teaserId = $(this).closest('.campaign-header-button').attr('id');

        // Hide all popups (or you can choose to show only the relevant one)
        $('.campaing-popup-container').removeClass('center-grid');

        // Show the popup with the matching ID
        $('.campaing-popup-container').each(function () {
            if ($(this).attr('id') === teaserId) {
                $(this).addClass('center-grid');
            }
        });
        let ctaText = "help center";
        let componentName = "header";
        headerctaClick(ctaText, componentName, "");
    });
})