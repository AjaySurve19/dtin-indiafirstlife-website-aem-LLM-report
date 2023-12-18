import { faqClick } from '../../../analytics/js/data-layer';

$(document).ready(function() {
    var closeAccord = $('.faq-component .cmp-contentfragment__elements .cmp-contentfragment__element--answer .cmp-contentfragment__element-value').addClass("accordion-close");

    $(".faq-component .cmp-contentfragment").click(function () {
        var accordTitle = $(this.querySelector('.cmp-contentfragment__title'));
        var accordElement = $(this.querySelector('.cmp-contentfragment__elements .cmp-contentfragment__element--answer .cmp-contentfragment__element-value'));
        if (accordElement.hasClass("accordion-close")) {
            $('.faq-component .cmp-contentfragment__elements .cmp-contentfragment__element--answer .cmp-contentfragment__element-value').addClass("accordion-close");
            $('.faq-component  .cmp-contentfragment .cmp-contentfragment__title').removeClass('negative');
            accordElement.removeClass("accordion-close");
            $(this.firstElementChild).addClass('negative');
            if ($(window).width() < 767) {
                accordTitle.css({
                    "padding": "0",
                    "margin-top":"8px",
                    "margin-bottom":"8px",
                });
            } 

            /* Analytics Integration Start*/
            try {
                var ctaText = accordTitle.text().trim();
                var ctaTitle = document.querySelector('.faq-component .cmp-tabs__tab--active').textContent.trim();
                faqClick(ctaText,ctaTitle,'faq component','');
            } catch (err) {
                console.error("Analytics Failed" + err.message);
            }
            /* Analytics Integration End*/
            
        }
        else {
            accordElement.addClass("accordion-close");
            $(this.firstElementChild).removeClass('negative');
            if ($(window).width() < 767) {
                accordTitle.css({
                    "padding-top":"16px",
                    "padding-bottom": "16px",
                    "margin-top":"0",
                    "margin-bottom":"0",
                });
            }
        }
    });
    $(closeAccord[0]).click();
});