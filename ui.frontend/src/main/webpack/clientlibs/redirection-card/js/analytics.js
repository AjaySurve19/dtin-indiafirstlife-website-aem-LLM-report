import { ctaInteraction } from "../../analytics/js/data-layer";

try{
    var redirectionCardsCta = document.querySelectorAll('.rc-card-wrapper a');
    
    if(redirectionCardsCta.length > 0){
        redirectionCardsCta.forEach(function(ele){
            ele.addEventListener('click', function(e){
                e.preventDefault();
                e.stopPropagation();
                var ctaText = e.currentTarget.querySelector('.rc-card-text').innerText.trim();
                var ctaTitle = $('.rc-title').text().trim();
                var componentName = "knowledge center";

                ctaInteraction(ctaText, ctaTitle, componentName, '', '');
            });
        });
    }

} catch(error){
    console.log('Element not found', error);
}