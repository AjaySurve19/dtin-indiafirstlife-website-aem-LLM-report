import { inputfieldInteraction } from '../../../analytics/js/data-layer';
import { internalSearch } from '../../../analytics/js/data-layer';

try {
    var learnBannerSearch = document.querySelector('.learnosearchcmp .learno-ipbtn-wrapper .learn-bannersearch-input');
    var learnBannerSearchButton = document.querySelector('.learnosearchcmp .learno-ipbtn-wrapper .learnoview-bannerbtn');

    if(learnBannerSearch){
        learnBannerSearch.addEventListener('focusout', function (event) {
            if (event.target.value != '') {
                var fieldName = "search box";
                var componentName = "learn banner search";
                var productId = '';
                inputfieldInteraction(fieldName, componentName, productId);
            }
        });
    }

    if(learnBannerSearchButton){
        learnBannerSearchButton.addEventListener('click', function (event) {
            var searchTerm = event.target.previousElementSibling.querySelector("input").value.trim();
            if(searchTerm != ''){
                var componentName = "learn banner search";
                var productId = '';
                internalSearch(searchTerm, componentName, productId);
            }            
        }); 
    }
    
} catch (error) {
    console.log('Element not found', error);
}