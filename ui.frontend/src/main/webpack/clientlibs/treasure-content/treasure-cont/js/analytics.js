import { tabInteraction,ctaInteraction } from '../../../analytics/js/data-layer';

// Treasure Filter analytics START

try{
    var treasureFilter = document.querySelectorAll('.treasure-anchor-card .treasure-content-card-filter .treasure-card-filtertab .blue-tab');
    treasureFilter.forEach(function (elem) {    
        elem.addEventListener('click', function (e) {
            var tabTitle = e.currentTarget.innerText.trim();
            var ctaTitle = e.currentTarget.closest(".treasure-content-card-filter").querySelector(".treasure-content-filter-title").innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            var productId='';
            tabInteraction(tabTitle,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

// Treasure Filter analytics END

// Treasure Cta analytics START

try{
    var treasureCta = document.querySelectorAll('.treasure-anchor-card .treasure-content-card-filter .treasure-card-filtertab .treasure-viewall');
    treasureCta.forEach(function (elem) {    
        elem.addEventListener('click', function (e) {
            var ctaText = e.currentTarget.innerText.trim();
            var ctaTitle = e.currentTarget.closest(".treasure-content-card-filter").querySelector(".treasure-content-filter-title").innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            ctaInteraction(ctaText,ctaTitle,componentName,"","");
        });
    });
} catch(error){
    console.error('Element not found', error);
}

// Treasure Cta analytics END

// Treasure Blog Cards analytics START

try{
    var treasureCardCta = document.querySelectorAll('.treasure-anchor-card .tab-content .treasure-contnet-cards .card');
    treasureCardCta.forEach(function (elem) {
        elem.addEventListener('click', function (e) {
            var ctaText = e.currentTarget.querySelector(".treasure-card-title").innerText.trim();
            var ctaTitle = e.currentTarget.closest(".treasure-anchor-card").querySelector(".treasure-content-card-filter .treasure-content-filter-title").innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            ctaInteraction(ctaText,ctaTitle,componentName,"","");
        });
    });
} catch(error){
    console.error('Element not found', error);
}

// Treasure Blog Cards analytics END

// Favorite Topic Cards analytics START

try{
    var FavTopCardCta = document.querySelectorAll('.favourite-Topic .fav-top-card .cmp-teaser .cmp-teaser__link');
    FavTopCardCta.forEach(function (elem) {
        elem.addEventListener('click', function (e) {
            var ctaText = e.currentTarget.querySelector(".cmp-teaser__title").innerText.trim();
            var ctaTitle = e.currentTarget.closest(".favourite-Topic").querySelector(".cmp-title").innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            ctaInteraction(ctaText,ctaTitle,componentName,"","");
        });
    });
} catch(error){
    console.error('Element not found', error);
}

// Favorite Topic Cards analytics END