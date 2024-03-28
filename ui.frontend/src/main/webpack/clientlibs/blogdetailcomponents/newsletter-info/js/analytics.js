import { newsletterSubscription } from '../../../analytics/js/data-layer';

//Podcast Load More CTA Analytics Start
export function newsletterSubClick(e){
    var ctaTitle = e.currentTarget.innerText.trim();
    var componentName = "newsletter-info";
    var productId='';
    newsletterSubscription(ctaTitle,componentName,productId);
}

//Podcast Load More CTA Analytics End