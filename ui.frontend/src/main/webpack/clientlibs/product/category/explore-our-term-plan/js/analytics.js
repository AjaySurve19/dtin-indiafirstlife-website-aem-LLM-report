/* Analytics Integration */
import { calculatepremiumClick } from '../../../../analytics/js/data-layer';
import { learnmoreClick } from '../../../../analytics/js/data-layer';

try {
    var calculatepremiumButton = document.querySelector('.explore-our-term-plan-container-section2 .product-term-content-fragment .cmp-contentfragment__element--porductDetailPageUrl .cmp-contentfragment__element-value');
    var learnMoreButton = document.querySelector('.explore-our-term-plan-container-section2 .product-term-content-fragment .cmp-contentfragment__element--productBuyNowUrlAndCtaText .cmp-contentfragment__element-value');

    var planName = document.querySelector('.explore-our-term-plan-container-section2 .product-term-content-fragment .cmp-contentfragment__element--productName .cmp-contentfragment__element-value').textContent.trim();
    var planType = document.querySelector('.explore-our-term-plan-container-section2 .product-term-content-fragment .cmp-contentfragment__element--dropdownField .cmp-contentfragment__element-value').textContent.trim();
    if (calculatepremiumButton) {
        calculatepremiumButton.addEventListener('click', function (event) {
            calculatepremiumClick(planName, planType, 'explore our term plan', '');
        });
    }

    if (learnMoreButton) {
        learnMoreButton.addEventListener('click', function (event) {
            learnmoreClick(planName, planType, 'explore our term plan', '');
        });
    }

} catch (err) {
    console.error("Analytics Failed" + err.message);
}
