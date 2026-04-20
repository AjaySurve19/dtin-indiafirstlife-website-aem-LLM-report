import { ctaInteraction } from "../../../analytics/js/data-layer";

// calc income tax cta analytics START

try{
    var calcIncomeTaxCta = document.querySelectorAll('.calculate-income-tax-for-fY-main-container .calculate-income-tax-for-fY-buttons-container .calculatefY-buttons a');
    calcIncomeTaxCta.forEach(function(elem){
        elem.addEventListener('click', function(e){
            var ctaText = e.currentTarget.innerText.trim();
            var ctaTitle = "";
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            ctaInteraction(ctaText,ctaTitle,componentName,"","");
        });
    })
} catch(error){
    console.error('Element not found', error);
}

// calc income tax cta analytics END