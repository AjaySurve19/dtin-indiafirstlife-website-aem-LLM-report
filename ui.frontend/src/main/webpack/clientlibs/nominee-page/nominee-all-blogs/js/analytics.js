import { ctaInteraction } from '../../../analytics/js/data-layer';

/* Nominee Blog Cta analytics start */

try{
    var nomineeBlogCta =  document.querySelectorAll('.slider1 .slidder-row .box-content a');
    nomineeBlogCta.forEach(function(element){
        element.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = '';
                if(e.currentTarget.closest(".cta")){
                    ctaTitle = e.currentTarget.closest(".box-content").querySelector(".blog-title").innerText.trim();
                }
                else{
                    ctaTitle = ctaText;
                }
                var componentName = "nominee central";
                var applicationId='';
                var productId='';
                ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

/* Nominee Blog Cta analytics end */
