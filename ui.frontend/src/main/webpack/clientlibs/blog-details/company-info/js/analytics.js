import { ctaInteraction } from '../../../analytics/js/data-layer';
// Company Info Link analytics START

try{
    var learnCardReadAll = document.querySelectorAll('.company-info .cmp-teaser .cmp-teaser__description p a');
    learnCardReadAll.forEach(function (btn) {    
        btn.addEventListener('click', function(e){
        var ctaText = e.currentTarget.innerText.trim();
        var ctaTitle = '';
        var componentName = "description box";
        var productId='';
        ctaInteraction(ctaText,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

// Company Info Link analytics END