import { tabInteraction } from '../../../analytics/js/data-layer';
import { filterAppy } from '../../../analytics/js/data-layer';
import { inputfieldInteraction } from '../../../analytics/js/data-layer';
import { internalSearch } from '../../../analytics/js/data-layer';
import { ctaInteraction } from '../../../analytics/js/data-layer';

//Download Claim Tab Analytics Start

try{
    var downloadClaimTabs = document.querySelectorAll('.download_claim_form_container .download_claim_form_tab_orange .cmp-tabs .cmp-tabs__tab');
    downloadClaimTabs.forEach(function(element){
        element.addEventListener('click', function(e){
                var tabTitle = e.currentTarget.innerText.trim();
                var ctaTitle = '';
                var componentName = "download claim form tab";
                var productId='';
                tabInteraction(tabTitle,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Download Claim Tab Analytics End

//Download Claim Dropdown Analytics Start

try{
    var downloadClaimDropdown = document.querySelectorAll('.download_claim_form_container .download_claim_form_tab_orange .dropdown_container .dropdown-content li');
    downloadClaimDropdown.forEach(function(element){
        element.addEventListener('click', function(e){
                var filterValue = e.currentTarget.innerText.trim();
                var ctaTitle = e.currentTarget.closest(".download_claim_form_tab_orange .cmp-tabs").querySelector(".cmp-tabs__tablist .cmp-tabs__tab--active").innerText.trim();
                var componentName = "download claim form";
                var productId='';
                filterAppy(filterValue,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Download Claim Dropdown Analytics End

//Download Claim Search Bar Analytics Start

try{
    var downloadClaimSearch = document.querySelectorAll('.claim-form-cards .download_claim_wrapper .search_section .search_wrapper input');
    downloadClaimSearch.forEach(function(element){
        element.addEventListener('focusout', function(e){
            if(e.target.value != ''){
                var fieldName = "search box";
                var componentName = "download claim form";
                var productId='';
                inputfieldInteraction(fieldName,componentName,productId);
            }
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Download Claim Search Bar Analytics End

//Download Claim Search Button Analytics Start

try{
    var downloadClaimSearchButton = document.querySelectorAll('.claim-form-cards .download_claim_wrapper .search_section .search_button');
    downloadClaimSearchButton.forEach(function(element){
        element.addEventListener('click', function(e){
            if(e.target.value != ''){
                var searchTerm = e.currentTarget.previousElementSibling.querySelector("input").value.trim();
                var componentName = "download claim form";
                var productId='';
                internalSearch(searchTerm,componentName,productId);
            }
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Download Claim Search Button Analytics End

//Download Claim Card Analytics Start
export function cardAnalyticsCall(){
    try{
        var downloadClaimCard = document.querySelectorAll('.claim_card_container .card_row_wrapper .card_wrapper a');
        downloadClaimCard.forEach(function(element){
            element.addEventListener('click', function(e){
                if(e.target.value != ''){
                    var ctaText = "download documents";
                    var ctaTitle = e.currentTarget.innerText.trim();
                    var componentName = "download claim form";
                    var productId='';
                    ctaInteraction(ctaText,ctaTitle,componentName,productId);
                }
            });
        });
    } catch(error){
        console.error('Element not found', error);
    }
}

//Download Claim Card Analytics End