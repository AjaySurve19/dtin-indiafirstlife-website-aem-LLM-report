import { ctaInteraction } from '../../../analytics/js/data-layer';

/* Nominee header links analytics start */

try{
    var nomineeHeaderLinks =  document.querySelectorAll('.Empower .Empower-row .myBtn_multi');
    nomineeHeaderLinks.forEach(function(element){
        element.addEventListener('click', function(e){
                var ctaText = e.currentTarget.nextElementSibling.innerText.trim();
                var ctaTitle = e.currentTarget.closest(".slick-initialized.slick-slider").previousElementSibling.querySelector('.item1 .main h2').innerText.trim();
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
