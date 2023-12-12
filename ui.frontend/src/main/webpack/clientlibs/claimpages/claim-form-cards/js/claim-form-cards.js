import { callClaimCenterPdfAPI } from './api';
document.addEventListener('DOMContentLoaded', function () {
    var searchButton;
    callClaimCenterPdfAPI();

    var activeTab = document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tablist');
    if (activeTab) {
        activeTab.addEventListener('click', function () {
            searchButton = document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tabpanel--active .search_button');
            callClaimCenterPdfAPI();

            /* attach click event for search Button Start */
            if (searchButton) {
                searchButton.addEventListener('click', function () {
                    callClaimCenterPdfAPI(true);
                });
            }
            /* attach click event for search Button End */
        });
    }

    searchButton = document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tabpanel--active .search_button');
    if (searchButton) {
        searchButton.addEventListener('click', function () {
            callClaimCenterPdfAPI(true);
        });
    }

});
