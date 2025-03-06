import { newsletterSubscription } from "../../analytics/js/data-layer";

export function iflNewsletterSub(e){
    var ctaTitle = e.currentTarget.closest(".newsletter-main-container").querySelector(".newsletter-title").innerText.trim();
    var componentName = "Newsletter";
    var productId = "";
    newsletterSubscription(ctaTitle,componentName,productId);
}