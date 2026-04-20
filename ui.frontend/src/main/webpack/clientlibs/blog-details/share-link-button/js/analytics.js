import { shareInitiate } from '../../../analytics/js/data-layer';
import { socialmediaiconClick } from '../../../analytics/js/data-layer';

// Share Link Button Toggle analytics START

try{
    var shareBtnToggle = document.querySelectorAll('.share-link .share-link__wrapper .share-link__button');
    shareBtnToggle.forEach(function (btn) {    
        btn.addEventListener('click', function (e) {
            var componentName = "";
            var ctaTitle = e.currentTarget.innerHTML;
            if(document.querySelector(".custom-blog-banner")!=null){
                componentName = "blog banner";
            }
            else if(document.querySelector(".podcast_details-leftContainer")!=null){
                componentName = "podcast";
            }
            else if(e.currentTarget.closest(".accidental-details-container")){
                componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
                ctaTitle = e.currentTarget.closest(".accidental-details-container").querySelector(".accidental-tittle .heading.text").innerText.trim();
            }
            else if(e.currentTarget.closest(".treasure-content-container")){
                componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
                ctaTitle = e.currentTarget.closest(".treasure-content-container").querySelector(".treasure-title").innerText.trim();
            }
        var productId='';
        shareInitiate(ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

// Share Link Button Toggle analytics END

// Share Link Button Link analytics START

try{
    var shareBtnLink = document.querySelectorAll('.share-link .share-link__wrapper .share-link__popup .share-link__popup-links');
    shareBtnLink.forEach(function (btn) {    
        btn.addEventListener('click', function(e){
        if(e.currentTarget.dataset.shareMedium == "copylink"){
            var iconName = 'copy';
        }
        else{
            var iconName = e.currentTarget.dataset.shareMedium.trim().toLowerCase();
        }
        if(e.currentTarget.closest(".blog-banner__left")){
            var ctaTitle = e.currentTarget.closest(".blog-banner__left").querySelector(".ifl-title .cmp-title__text").innerText.trim();
            var componentName = "blog banner";
            var productId='';
            socialmediaiconClick(iconName,ctaTitle,componentName,productId);
        }
        else if(e.currentTarget.closest(".custom-blog-banner")){
            var ctaTitle = e.currentTarget.closest(".custom-blog-banner").querySelector(".banner-text").innerText.trim();
            var componentName = "blog banner";
            var productId='';
            socialmediaiconClick(iconName,ctaTitle,componentName,productId);
        }
        else if(e.currentTarget.closest(".accidental-details-container")){
            var ctaTitle = e.currentTarget.closest(".accidental-details-container").querySelector(".accidental-tittle .heading.text").innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            var productId='';
            socialmediaiconClick(iconName,ctaTitle,componentName,productId);
        }
        else if(e.currentTarget.closest(".treasure-content-container")){
            var ctaTitle = e.currentTarget.closest(".treasure-content-container").querySelector(".treasure-title").innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            var productId='';
            socialmediaiconClick(iconName,ctaTitle,componentName,productId);
        }
        });
    });
} catch(error){
    console.error('Element not found', error);
}

// Share Link Button Link analytics END