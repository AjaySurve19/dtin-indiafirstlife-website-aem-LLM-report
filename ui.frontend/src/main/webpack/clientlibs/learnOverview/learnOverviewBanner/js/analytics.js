// import { inputfieldInteraction } from '../../../analytics/js/data-layer';
// import { internalSearch } from '../../../analytics/js/data-layer';

// // Learn Overview Banner Search input analytics START

// try{
//     var learnBannerSearch = document.querySelector('.learnosearchcmp .learno-ipbtn-wrapper .learn-bannersearch-input');
//     learnBannerSearch.addEventListener('focusout', function(e){
//         if(e.target.value != ''){
//             var fieldName = "search box";
//             var componentName = "learn banner search";
//             var productId='';
//             inputfieldInteraction(fieldName,componentName,productId);
//         }
//     });
// } catch(error){
//     console.log('Element not found', error);
// }

// // Learn Overview Banner Search input analytics END

// // Learn Overview Banner Search button analytics START

// try{
//     var learnBannerSearchButton = document.querySelector('.learnosearchcmp .learno-ipbtn-wrapper .learnoview-bannerbtn');
//     learnBannerSearchButton.addEventListener('click', function(e){
//     var searchTerm = e.target.previousElementSibling.value.trim();
//     if(searchTerm != ''){
//         var componentName = "learn banner search";
//         var productId = '';
//         internalSearch(searchTerm, componentName, productId);
//     }
//     });
// } catch(error){
//     console.log('Element not found', error);
// }

// // Learn Overview Banner Search button analytics END