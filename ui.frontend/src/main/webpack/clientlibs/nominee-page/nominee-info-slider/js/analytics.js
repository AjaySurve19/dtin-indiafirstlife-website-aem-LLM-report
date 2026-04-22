import { ctaInteraction } from '../../../analytics/js/data-layer';

/* Nominee header links analytics start */

try{
    var NomineeInfoCard =  document.querySelectorAll('.Nominee .Nominee-main a');
    NomineeInfoCard.forEach(function(element){
        element.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = e.currentTarget.closest('.Nominee-main').querySelector('.content h2').innerText.trim();
                var componentName = "nominee central";
                var applicationId='';
                var productId='';
                ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

/* Nominee header links analytics end */
