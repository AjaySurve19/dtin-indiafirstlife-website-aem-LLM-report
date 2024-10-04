import { selectLanguage,downloadDocument } from "../../../analytics/js/data-layer";

// Revision Page Language Dropdown analytics START

try{
    var revisionPageLang = document.querySelectorAll('.accidental-details-container .details-links .accidental-t .dropdown-content li a');
    revisionPageLang.forEach(function(elem){
        elem.addEventListener('click', function(e){
            var selectedLanguage = e.currentTarget.innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            var productId='';
            selectLanguage(selectedLanguage,componentName,productId);
        });
    })
} catch(error){
    console.log('Element not found', error);
}

// Revision Page Language Dropdown analytics END

// Revision Page Document Download analytics START

try{
    var revisionPageDoc = document.querySelector('.accidental-death-benefit .details-page-container .accidental-details-container .details-links .Download-link .Download-cont');
    if(revisionPageDoc){
        revisionPageDoc.addEventListener('click', function(e){
            var documentTitle = e.currentTarget.closest(".accidental-details-container").querySelector(".accidental-tittle .heading").innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            var productId='';
            downloadDocument(documentTitle,'','',componentName,productId);
        });
    }
} catch(error){
    console.log('Element not found', error);
}

// Revision Page Document Download analytics END