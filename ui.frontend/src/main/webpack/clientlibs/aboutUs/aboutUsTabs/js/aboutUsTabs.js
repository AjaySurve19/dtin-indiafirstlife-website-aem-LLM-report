import { tabInteraction } from "../../../analytics/js/data-layer";

document.addEventListener('DOMContentLoaded', function() {
    $('.about-us-orange-tabs .cmp-tabs__tablist li').each(function() {
        $(this).on('click', function(event) {
            const tabTitle = $(event.target).closest('li').text();
            const componentName = "centralised product repository";
            const ctaTitle = ""
            const productId = "";
    
            tabInteraction(tabTitle,ctaTitle,componentName,productId)
        });
    });
})