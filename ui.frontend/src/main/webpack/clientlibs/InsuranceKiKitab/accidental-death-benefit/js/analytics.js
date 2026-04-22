import { selectLanguage,downloadDocument,ctaInteraction } from "../../../analytics/js/data-layer";

// Revision Page Language Dropdown analytics START

try{
    var revisionPageLang = document.querySelectorAll('.accidental-details-container .details-links .accidental-t .dropdown-content li a');
    revisionPageLang.forEach(function(elem){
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

// Revision Page Language Dropdown analytics END

// Revision Page Document Download analytics START

try{
    var revisionPageDoc = document.querySelector('.accidental-death-benefit .details-page-container .accidental-details-container .details-links .Download-link .Download-cont');
    if(revisionPageDoc){
        revisionPageDoc.addEventListener('click', function(e){
            var documentTitle = e.currentTarget.closest(".accidental-details-container").querySelector(".accidental-tittle .heading").innerText.trim();
            var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
            var productId='';
            downloadDocument(documentTitle,'','',componentName,productId);
        });
    }
} catch(error){
    console.error('Element not found', error);
}

// Revision Page Document Download analytics END

//Prev Next Button Analytics 
try{
    var bannerPrevNext = document.querySelectorAll('.accidental-death-benefit  .accidental-picture .play-controls a');
    if( bannerPrevNext.length > 0 ){
        bannerPrevNext.forEach(function(ele){
            ele.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = $(".accidental-tittle .heading").text().trim();
                var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
                ctaInteraction(ctaText,ctaTitle,componentName,'','');
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

//Related Topics Card Analytics 

try{
    var relatedTopicCards = document.querySelectorAll('.related-topics  .related-topics-cards .cmp-teaser__link');
    if( relatedTopicCards.length > 0 ){
        relatedTopicCards.forEach(function(ele){
            ele.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = $(".related-topics .text .cmp-text").text().trim();
                var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
                ctaInteraction(ctaText,ctaTitle,componentName,'','');
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

//See your policy

try{
    var seePolicyCTA = document.querySelectorAll('.want-see-your-policy  .cmp-teaser__action-container a');
    if( seePolicyCTA.length > 0 ){
        seePolicyCTA.forEach(function(ele){
            ele.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = $(".want-see-your-policy .cmp-teaser__title").text().trim();
                var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
                ctaInteraction(ctaText,ctaTitle,componentName,'','');
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

// Talk To Advisory 

try{
    var talkToAdvisoryCta = document.querySelectorAll('.talk-to-advisory .cmp-teaser__action-container a');
    if( talkToAdvisoryCta.length > 0 ){
        talkToAdvisoryCta.forEach(function(ele){
            ele.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = $(".talk-to-advisory .cmp-teaser__title").text().trim();
                var componentName = "ask an expert popup";
                ctaInteraction(ctaText,ctaTitle,componentName,'','');
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}
