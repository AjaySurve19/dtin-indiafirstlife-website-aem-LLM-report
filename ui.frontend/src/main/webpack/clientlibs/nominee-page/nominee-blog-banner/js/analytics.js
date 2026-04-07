import { shareInitiate,downloadDocument } from '../../../analytics/js/data-layer';

/* Nominee banner share analytics start */

try{
    var NomineeBannerShare = document.querySelectorAll('.banner .main-banner .share-link__wrapper .share-link__button');
    if(NomineeBannerShare){
        NomineeBannerShare.forEach(function(element){
            element.addEventListener('click', function(e){
                    var ctaTitle = e.currentTarget.closest(".banner-text").querySelector('h1').innerText.trim();
                    var componentName = "nominee central";
                    var productId='';
                    shareInitiate(ctaTitle,componentName,productId);
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

/* Nominee banner share analytics end */

/* Nominee banner Cta analytics staet */

try{
    var NomineeBannerDownload = document.querySelectorAll('.banner .main-banner .book-of-imp-cta a');
    if(NomineeBannerDownload){
        NomineeBannerDownload.forEach(function(element){
            element.addEventListener('click', function(e){
                    var documentTitle = e.currentTarget.closest(".banner-text").querySelector('h1').innerText.trim();
                    var selectedMonth = '';
                    var selectedYear = '';
                    var componentName = "nominee central";
                    var productId='';
                    downloadDocument(documentTitle,selectedMonth,selectedYear,componentName,productId);
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

/* Nominee banner Cta analytics end */