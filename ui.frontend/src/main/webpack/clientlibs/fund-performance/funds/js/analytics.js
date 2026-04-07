import { selectLanguage , downloadDocument } from "../../../analytics/js/data-layer";

// Funds Doc Download analytics START

try{
    var indexPageLang = document.querySelectorAll('.fund-detail-main .individualcard .fund-factsheet .factsheet-card-wrap .factsheet-card li [data-fundpdf]');
    indexPageLang.forEach(function(elem){
        elem.addEventListener('click', function(e){
            var documentTitle = e.currentTarget.innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            var productId='';
            downloadDocument(documentTitle,"","",componentName,productId);
        });
    })
} catch(error){
    console.error('Element not found', error);
}

// Funds Doc Download analytics END