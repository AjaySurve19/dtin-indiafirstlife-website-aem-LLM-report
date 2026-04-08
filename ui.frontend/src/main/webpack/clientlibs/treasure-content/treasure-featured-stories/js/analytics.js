import { ctaInteraction,filterAppy } from "../../../analytics/js/data-layer";

// Featured Stories Cards analytics START

try{
    var FeatStoriesCardCta = document.querySelectorAll('.featured-stories-cards .featured-stories-card-show .featured-stories-card');
    FeatStoriesCardCta.forEach(function (elem) {
        elem.addEventListener('click', function (e) {
            var ctaText = e.currentTarget.querySelector(".heading-featured-story").innerText.trim();
            var ctaTitle = e.currentTarget.closest(".featured-stories-container").querySelector(".title-drop h3").innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            ctaInteraction(ctaText,ctaTitle,componentName,"","");
        });
    });
} catch(error){
    console.error('Element not found', error);
}

// Featured Stories Cards analytics END

// Featured Stories Filter analytics START

try{
    var FeatStoriesFilter = document.querySelectorAll('.featured-stories-container .featured-sort-dropdown .dropdown_section .dropdown_wrap ul li');
    FeatStoriesFilter.forEach(function (elem) {    
        elem.addEventListener('click', function (e) {
            var filterValue = e.currentTarget.innerText.trim();
            var ctaTitle = e.currentTarget.closest(".featured-sort-dropdown").querySelector("p").innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            var productId='';
            filterAppy(filterValue,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

// Featured Stories Filter analytics END