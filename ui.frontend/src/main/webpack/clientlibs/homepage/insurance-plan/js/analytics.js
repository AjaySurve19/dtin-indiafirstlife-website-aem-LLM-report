/* Analytics Integration */
import { calculatepremiumClick } from '../../../analytics/js/data-layer';
import { learnmoreClick } from '../../../analytics/js/data-layer';

try {
    var calcPremiumButton = document.querySelectorAll(".ifl-insurance-plans .cmp-contentfragment__element--porductDetailPageUrl a");
    var learnMoreButton = document.querySelectorAll(".ifl-insurance-plans .cmp-contentfragment__element--productBuyNowUrlAndCtaText a");

    if (calcPremiumButton) {
        calcPremiumButton.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var planName = event.target.closest(".cmp-contentfragment").querySelector(".cmp-contentfragment__title").textContent.trim();
                var planType = event.target.closest(".cmp-contentfragment").querySelector(".cmp-contentfragment__element--dropdownField .cmp-contentfragment__element-value").textContent.trim();
                calculatepremiumClick(planName, planType, 'most loved insurance plans', ' ');
            });
        });
    }

    if (learnMoreButton) {
        calcPremiumButton.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var planName = event.target.closest(".cmp-contentfragment").querySelector(".cmp-contentfragment__title").textContent.trim();
                var planType = event.target.closest(".cmp-contentfragment").querySelector(".cmp-contentfragment__element--dropdownField .cmp-contentfragment__element-value").textContent.trim();
                learnmoreClick(planName, planType, 'most loved insurance plans', ' ');
            });
        });
    }
}catch(err){
    console.error("Analytics Failed" + err.message)
}
