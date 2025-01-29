/* Analytics Integration */
import { calculatepremiumClick } from '../../../../analytics/js/data-layer';
import { learnmoreClick } from '../../../../analytics/js/data-layer';

try {
    var calculatepremiumButton = document.querySelectorAll('.product-term-content-fragment .cmp-contentfragment__element--porductDetailPageUrl .cmp-contentfragment__element-value');
    var learnMoreButton = document.querySelectorAll('.product-term-content-fragment .cmp-contentfragment__element--productBuyNowUrlAndCtaText .cmp-contentfragment__element-value');

   
    var planName = document.querySelector('.product-term-content-fragment .cmp-contentfragment__element--productName .cmp-contentfragment__element-value').innerText.trim();
    var planType = "";
        
    if (document.querySelector('.product-term-content-fragment .cmp-contentfragment__element--dropdownField .cmp-contentfragment__element-value') != null) { 
        planType=document.querySelector('.product-term-content-fragment .cmp-contentfragment__element--dropdownField .cmp-contentfragment__element-value').innerText.trim();
    }
    if (calculatepremiumButton) {
        calculatepremiumButton.forEach(function (element) { 
            element.addEventListener('click', function (event) {
                calculatepremiumClick(planName, planType,document.querySelector(".explore-our-term-plan-container .explore-our-term-plan-teaser-text").innerText.trim(), '');
            });    
        })
        
    }

    if (learnMoreButton) {
        learnMoreButton.forEach(function (element) {
            element.addEventListener('click', function (event) {
                learnmoreClick(planName, planType,document.querySelector(".explore-our-term-plan-container .explore-our-term-plan-teaser-text").innerText.trim(), '');
            });
        })
    }

} catch (err) {
    console.error("Analytics Failed" + err.message);
}
