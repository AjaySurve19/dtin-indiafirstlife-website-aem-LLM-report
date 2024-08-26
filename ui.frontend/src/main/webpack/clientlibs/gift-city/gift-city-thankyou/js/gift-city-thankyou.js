import { ctaInteraction } from "../../../analytics/js/data-layer";

document.addEventListener('DOMContentLoaded', function() {
    const username = sessionStorage.getItem('city_username');
    
    // Get the element by ID
    const thankuPersonElement = document.getElementById('thanku-person');
    
    // Update the element's text content
    if (username) {
        thankuPersonElement.textContent = `Dear ${username},`;
    } else {
        thankuPersonElement.textContent = 'Dear XYZ,';
    }

    $('.giftcity-tahnku-address a').on('click',function() {
        let ctaText = $(this).text().trim();
        let ctaTitle = "email/mobile..";
        let componentName = "gift city";
        ctaInteraction(ctaText,ctaTitle,componentName,'','');
    })
})