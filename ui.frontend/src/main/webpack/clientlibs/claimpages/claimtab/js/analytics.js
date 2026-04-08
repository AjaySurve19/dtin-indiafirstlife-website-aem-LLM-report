import { tabInteraction } from '../../../analytics/js/data-layer';

//Register Claim Banner Continue Button Analytics Start


if(document.querySelector('.claimtab-section .register-claim-tab .tabs.mob-box-container')!=null){
var registerClaimTabs = document.querySelector('.claimtab-section .register-claim-tab .tabs.mob-box-container').firstElementChild.firstElementChild.querySelectorAll("li");

if (registerClaimTabs != null) {
    try {
        registerClaimTabs.forEach(function (element) {
            element.addEventListener('click', function (e) {
                var tabTitle = e.currentTarget.innerText.trim();
                var ctaTitle = e.currentTarget.closest(".register-claim-tab").querySelector(".text .cmp-text").innerText.trim();
                var componentName = "register claim tab";
                var productId = '';
                tabInteraction(tabTitle, ctaTitle, componentName, productId);
            });
        });
    } catch (error) {
        console.error('Element not found', error);
    }

}
}

//Register Claim Banner Continue Button Analytics End