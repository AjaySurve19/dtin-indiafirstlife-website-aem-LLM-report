import { inputfieldInteraction, searchInitiate } from '../../../analytics/js/data-layer';
import { callClaimCenterPdfAPI } from './api';
document.addEventListener('DOMContentLoaded', function () {

    callClaimCenterPdfAPI();

    $('.category_select .dropdown_container .dropdown-content li').each(function() {
        $(this).on('click', function() {
            const fieldName = $(event.target).closest('li').data('value'); // Change 'closet' to 'closest'
            const componentName = "download claim form";
            const productId = "";
            console.log(fieldName, componentName, productId);
    
            inputfieldInteraction(fieldName, componentName, productId);
        });
    });

    $('#search_input').on('keyup input', function() {
        const componentName = "download claim form";
        const productId = "";
        searchInitiate(componentName,productId);
    })

    var activeTab = document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tablist');
    if (activeTab) {
        activeTab.addEventListener('click', function () {
            var searchInputRefresh = document.querySelector(".download_claim_form_tab_orange .cmp-tabs__tabpanel--active .search_section .search_wrapper input");

            callClaimCenterPdfAPI();

            /* attach click event for search Button on tab change Start */
            clickEventSearchButton();
            /* attach click event for search Button on tab change End */

            /* attach click event for category dropdown on tab change Start */
            clickEventCategoryDrop();
            /* attach click event for category dropdown on tab change End */

            searchInputRefresh.value = ''; // Resetting the input value to an empty string
        });
    }

    /* attach click event for search Button on page load Start */
    clickEventSearchButton();
    /* attach click event for search Button on page load End */

    /* attach click event for category dropdown on page change Start */
    clickEventCategoryDrop();
    /* attach click event for category dropdown on page change End */

});

function clickEventCategoryDrop(){
    var categoryDrop = document.querySelector(".download_claim_form_tab_orange .cmp-tabs__tabpanel--active .category_select .dropdown_container");
    if (categoryDrop == null) { 
        categoryDrop = document.querySelector(".download_claim_form_container .category_select .dropdown_container");
    }
    if(categoryDrop){
        categoryDrop.addEventListener('click', function (event) {
            if (document.querySelector(".download_claim_form_tab_orange .cmp-tabs__tabpanel--active .search_section .search_wrapper input") != null) {
                document.querySelector(".download_claim_form_tab_orange .cmp-tabs__tabpanel--active .search_section .search_wrapper input").value = "";
            } else { 
                document.querySelector(".download_claim_form_container .search_section .search_wrapper input").value = "";
            }
            callClaimCenterPdfAPI();
        });
    }    
}

function clickEventSearchButton(){
    var searchButton = document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tabpanel--active .search_button');
    if (searchButton == null) { 
        searchButton = document.querySelector('.download_claim_form_container .search_button');
    }
    if (searchButton) {
        searchButton.addEventListener('click', function () {
            callClaimCenterPdfAPI(true);
        });
    }
}
