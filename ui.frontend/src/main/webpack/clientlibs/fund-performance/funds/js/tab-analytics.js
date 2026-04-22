import { tabInteraction } from "../../../analytics/js/data-layer";

//funds tab analytics start

try {
    var fundsTabCta = document.querySelectorAll(".learnbannerfilter .learno-filter-main-container .learno-tabs a");
    fundsTabCta.forEach(function(element){
        element.addEventListener("click",function(event){
            var tabTitle = event.currentTarget.innerText.trim();
            var ctaTitle = "";
            tabInteraction(tabTitle,ctaTitle,"fund performance","");
        })
    })
} catch (error) {
    console.error("element not found", error);
}


//funds tab analytics end