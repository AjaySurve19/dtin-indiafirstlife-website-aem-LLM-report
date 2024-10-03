import { tabInteraction } from "../../../analytics/js/data-layer";

document.addEventListener('DOMContentLoaded', function() {
    $('.about_tabs_wrapper .cmp-tabs__tablist li').each(function() {
        $(this).on('click', function(event) {
            const tabTitle = $(event.target).closest('li').text();
            const componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            const ctaTitle = ""
            const productId = "";
    
            tabInteraction(tabTitle,ctaTitle,componentName,productId)
        });
    });
})