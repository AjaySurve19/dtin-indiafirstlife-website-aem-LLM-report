import { ctaInteraction } from "../../analytics/js/data-layer";

//Unclaimed Amount Login Button Analytics Start

try{
    var bannerBlueBox = document.querySelectorAll('.unclaimed-amount-contain  .unclaimed-amount-sec1 .unclaimed-amount-text-cont a');
    bannerBlueBox.forEach(function(ele){
        ele.addEventListener('click', function(e){
            var ctaText = e.currentTarget.innerText.trim();
            var ctaTitle = e.currentTarget.closest("p").innerText.replace(ctaText,"").trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            ctaInteraction(ctaText,ctaTitle,componentName,'','');
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Unclaimed Amount Login Button Analytics End