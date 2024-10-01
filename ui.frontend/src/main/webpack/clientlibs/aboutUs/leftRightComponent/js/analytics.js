/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';
import { bannerInteraction } from '../../../analytics/js/data-layer';

try {
    var readMoreRightButton = document.querySelectorAll('.left_right_section .right_container .button_noBg a');
    var readMoreLeftButton = document.querySelectorAll('.left_right_section .left_container .button_noBg a');
    var orangeBgButtons = document.querySelectorAll('.bg-orange .left_right_section .left_container .button');

    if (readMoreRightButton.length > 0) {
        readMoreRightButton.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var ctaText = event.target.textContent.trim();
                var ctaTitle;
                var componentName = document.querySelector('.learn-over-view-filter-cont .learnbannerfilter .learno-filter-main-container .active').textContent.trim();
                var titleLeftTag = event.target.closest('.left_right_section').querySelector('.left_container .big_title');
                if(titleLeftTag){
                    ctaTitle = titleLeftTag.textContent.trim().replace(/\n/g, ' ');
                }
                var titleRightTag = event.target.closest('.left_right_section').querySelector('.right_container .heading_text');
                if(titleRightTag){
                    ctaTitle = titleRightTag.textContent.trim().replace(/\n/g, ' ');
                }
                ctaInteraction(ctaText, ctaTitle, componentName, '');
            });
        });
    }

    if (readMoreLeftButton.length > 0) {
        readMoreLeftButton.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var ctaText = event.target.textContent.trim();
                var ctaTitle;
                var componentName = document.querySelector('.learn-over-view-filter-cont .learnbannerfilter .learno-filter-main-container .active').textContent.trim();
                var titleRightTag = event.target.closest('.left_right_section').querySelector('.right_container .big_title')
                if(titleRightTag){
                    ctaTitle = titleRightTag.textContent.trim().replace(/\n/g, ' ');
                }
                var titleLeftTag = event.target.closest('.left_right_section').querySelector('.left_container .heading_text');
                if(titleLeftTag){
                    ctaTitle = titleLeftTag.textContent.trim().replace(/\n/g, ' ');
                }
                ctaInteraction(ctaText, ctaTitle, componentName, '');
            });
        });
    }

    if (orangeBgButtons.length > 0) {
        orangeBgButtons.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var bannerText = event.target.textContent.trim();
                var bannerTitle = '';
                var componentName = document.querySelector('.learn-over-view-filter-cont .learnbannerfilter .learno-filter-main-container .active').textContent.trim();
                var bannerTitleWrap = event.target.closest('.left_container').querySelectorAll('.heading_text .cmp-text p');
                bannerTitleWrap.forEach(function (element) {
                    bannerTitle += element.textContent.trim().replace(/\n/g, ' ') + ' ';
                });
                bannerTitle = bannerTitle.trim();
                bannerInteraction(bannerText,bannerTitle,'',componentName,'');
            });
        });
    }

    if(window.location.href.split("/").pop().split(".")[0].split("#")[0] == "update-nominee-details" || window.location.href.split("/").pop().split(".")[0].split("#")[0] == "do-not-call-registry" || window.location.href.split("/").pop().split(".")[0].split("#")[0] == "how-to-do-a-fund-switch")
    {
        var doNotReplyPage = document.querySelectorAll('.left_right_section .right_container .text a');

        if (doNotReplyPage.length > 0) {
            doNotReplyPage.forEach(function (element) {
                element.addEventListener('click', function (event) {
                    var ctaText = event.target.textContent.trim();
                    var ctaTitle = event.target.closest(".left_right_section").querySelector(".left_container .text").innerText.trim();
                    var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
                    ctaInteraction(ctaText, ctaTitle, componentName, "" , '');
                });
            });
        }

    }

} catch (err) {
    console.error("analytics failed" + err.message);
}