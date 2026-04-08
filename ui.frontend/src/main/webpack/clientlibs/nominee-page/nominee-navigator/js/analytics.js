import { downloadDocument } from '../../../analytics/js/data-layer';

/* Nominee header links analytics start */

try{
    var NomineeInfoCard =  document.querySelectorAll('.navigater .navigate_container a');
    NomineeInfoCard.forEach(function(element){
        element.addEventListener('click', function(e){
                var documentTitle = e.currentTarget.closest('.item1').querySelector('h2').innerText.trim();
                var selectedMonth = '';
                var selectedYear = '';
                var componentName = "nominee central";
                var productId='';
                downloadDocument(documentTitle,selectedMonth,selectedYear,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

/* Nominee header links analytics end */
