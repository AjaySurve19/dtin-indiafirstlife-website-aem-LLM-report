import { headerctaClick, selectLanguage} from "../../../analytics/js/data-layer";

document.addEventListener('DOMContentLoaded', function () {
    $('.campaign-header-button').on('click', function (event) {
    if(!$(event.currentTarget).find("a").attr("href") || $(event.currentTarget).find("a").attr("href") == "#")
    {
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
    }
        let ctaText = "help center";
        let componentName = "header";
        headerctaClick(ctaText, componentName, "");
    });
    $(".campaign-header-wrapper .dropdown_section .dropdown-content li").on('click',function(event){
        let selectedLanguage = event.currentTarget.dataset.value;
        let componentName = "header";
        selectLanguage(selectedLanguage,componentName,'');
    });

    $('.brand-dropdown-wrap').click(function(){
        $(this).find('.brand-dropdown-content').toggleClass('dsp-none');
        $(this).toggleClass('rotate_img');
    });
})