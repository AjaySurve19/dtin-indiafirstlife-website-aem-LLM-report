import {ctaInteraction} from "./../../../analytics/js/data-layer";

// Breadcrumb analytics START

try{
    var breadcrumb = document.querySelectorAll('.page-breadcrumb .cmp-breadcrumb__list .cmp-breadcrumb__item .cmp-breadcrumb__item-link');
    breadcrumb.forEach(function (btn) {    
        btn.addEventListener('click', function(e){
        var ctaText = e.currentTarget.innerText.trim();
        var ctaTitle = "";
        var componentName = "breadcrumb";
        var applicationId = '';
        var productId='';
        ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

// Breadcrumb analytics END