import { shareInitiate } from '../../../analytics/js/data-layer';
import { socialmediaiconClick } from '../../../analytics/js/data-layer';

// Share Link Button Toggle analytics START

try{
    var learnCardReadAll = document.querySelectorAll('.share-link .share-link__wrapper .share-link__button');
    learnCardReadAll.forEach(function (btn) {    
        btn.addEventListener('click', function(e){
        var ctaTitle = e.currentTarget.closest(".blog-banner__left").querySelector(".ifl-title .cmp-title__text").innerText.trim();
        var componentName = "blog banner";
        var productId='';
        shareInitiate(ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.log('Element not found', error);
}

// Share Link Button Toggle analytics END

// Share Link Button Link analytics START

try{
    var learnCardReadAll = document.querySelectorAll('.share-link .share-link__wrapper .share-link__popup .share-link__popup-links');
    learnCardReadAll.forEach(function (btn) {    
        btn.addEventListener('click', function(e){
        if(e.currentTarget.dataset.shareMedium == "copylink"){
            var iconName = 'copy';
        }
        else{
            var iconName = e.currentTarget.dataset.shareMedium.trim().toLowerCase();
        }
        var ctaTitle = e.currentTarget.closest(".blog-banner__left").querySelector(".ifl-title .cmp-title__text").innerText.trim();
        var componentName = "blog banner";
        var productId='';
        socialmediaiconClick(iconName,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.log('Element not found', error);
}

// Share Link Button Link analytics END