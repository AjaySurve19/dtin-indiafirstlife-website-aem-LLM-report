import { selectLanguage } from "../../../analytics/js/data-layer";

// Index Page Language Dropdown analytics START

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

// Index Page Language Dropdown analytics END