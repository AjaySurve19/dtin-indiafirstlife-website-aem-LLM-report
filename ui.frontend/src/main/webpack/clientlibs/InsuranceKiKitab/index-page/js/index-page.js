import { selectLanguage , downloadDocument, ctaInteraction } from "../../../analytics/js/data-layer";

// Index Page Language Dropdown analytics START

try{
    var indexPageLang = document.querySelectorAll('.index-page-navs .index-page-tabs .index-nv2 .dropdown-content.lang_dropdown li a');
    indexPageLang.forEach(function(elem){
        elem.addEventListener('click', function(e){
            var selectedLanguage = e.currentTarget.innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            var productId='';
            selectLanguage(selectedLanguage,componentName,productId);
        });
    })
} catch(error){
    console.error('Element not found', error);
}

// Index Page Language Dropdown analytics END

// Index Page Document Download analytics START

try{
    var indexPageDoc = document.querySelector('.index-page-navs .index-page-tabs .index-nv2 .Download-link .Download-cont');
    indexPageDoc.addEventListener('click', function(e){
        var documentTitle = e.currentTarget.closest(".index-page-navs").querySelector(".index-tittles .heading.title").innerText.trim();
        var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
        var productId='';
        downloadDocument(documentTitle,'','',componentName,productId);
    });
} catch(error){
    console.error('Element not found', error);
}

// Index Page Document Download analytics END

// Index Page Redirections analytics START

try{
    var indexPageCTA = document.querySelectorAll('.index-page-section .negative-though-variation .index-cards .cards-description ul li a');
    if(indexPageCTA){
        indexPageCTA.forEach(function(ele){
            ele.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = e.currentTarget.closest(".index-page-section").querySelector(".index-tittles .heading").innerText.trim();
                var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
                var productId='';
                ctaInteraction(ctaText,ctaTitle,componentName,"","");
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

// Index Page Redirections analytics END