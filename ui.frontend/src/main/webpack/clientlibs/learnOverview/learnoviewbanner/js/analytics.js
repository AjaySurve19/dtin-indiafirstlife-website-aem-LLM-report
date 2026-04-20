import { inputfieldInteraction } from '../../../analytics/js/data-layer';
import { internalSearch } from '../../../analytics/js/data-layer';
import { bannerInteraction } from '../../../analytics/js/data-layer';

try {
    var learnBannerSearch = document.querySelector('.learnosearchcmp .learno-ipbtn-wrapper .learn-bannersearch-input');
    var learnBannerSearchButton = document.querySelector('.learnosearchcmp .learno-ipbtn-wrapper .learnoview-bannerbtn');
    var learnBannerButton = document.querySelectorAll('.learnoview-maincontainer .learnoview-txt-wrapper .button-container .cmp-button');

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
    if(learnBannerButton){
        learnBannerButton.forEach(function(e){
            e.addEventListener('click', function (event) {
                var bannerText = event.currentTarget.textContent.trim();
                var bannerTitle = event.currentTarget.closest(".learnoview-txt-wrapper").querySelector(".cmp-teaser .cmp-teaser__title").textContent.trim();
                var bannerPosition = 0;
                var componentName = "career top banner";
                var productId = '';
                bannerInteraction(bannerText,bannerTitle,bannerPosition,componentName,productId)
            }); 
        });
    }
    
} catch (error) {
    console.error('Element not found', error);
}