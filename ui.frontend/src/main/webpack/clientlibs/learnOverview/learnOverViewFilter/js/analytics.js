/* Analytics Integration */
import { submenuClick,tabInteraction } from '../../../analytics/js/data-layer';

try {
    var learnTabs = document.querySelectorAll('.learno-filter-main-container li a');

    if (learnTabs.length > 0) {
        learnTabs.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var menuText = event.target.textContent.trim();
                if (event.target.closest(".funds-analytics-fixes")) {
                    tabInteraction(menuText,"",window.location.href.split("/").pop().split(".")[0].split("#")[0],"");
                } else {
                    submenuClick(menuText, 'learn filter', '');
                }
            });
        });
    }

} catch (err) {
    console.error("Analytics Failed" + err.message);
}
