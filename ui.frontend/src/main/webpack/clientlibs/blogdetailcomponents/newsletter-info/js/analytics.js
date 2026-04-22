import { newsletterSubscription , ctaInteraction } from '../../../analytics/js/data-layer';

//Podcast Load More CTA Analytics Start
export function newsletterSubClick(e){
    var ctaTitle = e.currentTarget.innerText.trim();
    var componentName = "newsletter-info";
    var productId='';
    newsletterSubscription(ctaTitle,componentName,productId);
}

//Podcast Load More CTA Analytics End

//Related Articles CTA Analytics Start
try{
    var relatedBlogCards = document.querySelectorAll('.blog-related-articles-main .bra-card a');
    if( relatedBlogCards.length > 0 ){
        relatedBlogCards.forEach(function(ele){
            ele.addEventListener('click', function(e){
                var ctaText = e.currentTarget.querySelector('.bra-card-body .bra-card-title').innerText.trim();
                var ctaTitle = $('.bra-heading').text().trim();
                var componentName = "knowledge center";
                ctaInteraction(ctaText,ctaTitle,componentName,'','');
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

//blogs-revamp-expert-talk CTA Analytics Start
try{
    var blogsRevampExpert = document.querySelectorAll('.blogs-revamp-expert .cmp-teaser__action-container a');
    if( blogsRevampExpert.length > 0 ){
        blogsRevampExpert.forEach(function(ele){
            ele.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = $(".blogs-revamp-expert .cmp-teaser__title").text().trim();
                var componentName = "ask an expert popup";
                ctaInteraction(ctaText,ctaTitle,componentName,'','');
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}
