/* Analytics Integration */
import { tabInteraction } from '../../../analytics/js/data-layer';
import { ctaInteraction } from '../../../analytics/js/data-layer';

try {
    var downloadTabs = document.querySelectorAll('.download_section_bg .downloadperiod .download_period-main-container .download_period-tab-wrap .download_period-link');
    var boardMemberList = document.querySelectorAll('.download_section_bg .about_tabs_wrapper .cmp-tabs__tabpanel--active .boards_memebr_list .cmp-text ul li');

    if (downloadTabs.length > 0) {
        downloadTabs.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var tabTitle = event.target.textContent.trim();
                tabInteraction(tabTitle, '', 'about tabs', '');
            });
        });
    }

    if (boardMemberList.length > 0) {
        boardMemberList.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var ctaText = event.target.textContent.trim();
                var ctaTitle = event.target.closest('.cmp-tabs').querySelector('.cmp-tabs__tablist .cmp-tabs__tab--active').textContent.trim();
                ctaInteraction(ctaText, ctaTitle, 'board member list', '');
            });
        });
    }
} catch (err) {
    console.error("analytics failed" + err.message);
}