import { calculatepremiumClick, learnmoreClick } from "../../../analytics/js/data-layer";

try {
    var topInsuranceCta = document.querySelectorAll('.top-insurance-content .cmp-teaser__action-container a');

    if (topInsuranceCta.length > 0) {
        topInsuranceCta.forEach(function(ele){
            ele.addEventListener('click', function(e){
                // e.preventDefault();
                // e.stopPropagation();
                var planName = e.currentTarget.closest('.top-insurance-content').querySelector('.cmp-text').innerText.trim();
                var planType = e.currentTarget.closest('.top-insurance-content').querySelectorAll('.cmp-text')[1].innerText.trim();
                var componentName = $('.top-insurance-plan .cmp-title__text').text().trim();
                var productId = '';

                // find index within the same container
                var links = e.currentTarget.closest('.cmp-teaser__action-container').querySelectorAll('a');
                var index = Array.from(links).indexOf(e.currentTarget);

                if(index === 0){
                    // Check Premium button
                    calculatepremiumClick(planName, planType, componentName, productId);

                } else if(index === 1){
                    // Learn More button
                    learnmoreClick(planName, planType, componentName, productId);
                }

            });
        });
    }

} catch(error){
    console.log('Element not found', error);
}