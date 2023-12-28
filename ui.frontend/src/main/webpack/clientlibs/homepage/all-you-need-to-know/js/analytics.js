/* Analytics Integration */
import { tabInteraction } from '../../../analytics/js/data-layer';
import { ctaInteraction } from '../../../analytics/js/data-layer';


try{
var tabs = document.querySelectorAll(".all-you-need-to-know .faq-left-right .cmp-tabs .cmp-tabs__tablist li");
var showmorebtns = document.querySelectorAll(".all-you-need-to-know .faq-left-right .cmp-tabs__tabpanel .all-you-need-cards-container .all-you-need-content--button .cmp-button");
var ctatitle =document.get
if (tabs.length > 0) {
    tabs.forEach(function (element) {
        element.addEventListener('click', function (event) {
            var tabTitle = event.target.textContent.trim();
            var componentName = document.querySelector('.all-you-need-to-know .all-you-need-title--teaser .cmp-teaser__title').textContent.trim();

            tabInteraction(tabTitle, '', componentName, '');
        });
    });
}

if(showmorebtns.length > 0){
    showmorebtns.forEach(function(element){
        element.addEventListener('click',function(event){
                var ctaText=event.target.textContent.trim();
                var componentName =document.querySelector('.all-you-need-to-know .all-you-need-title--teaser .cmp-teaser__title').textContent.trim();
            ctaInteraction(ctaText,'',componentName,'');
        })
    })
}

}catch(error){
    console.error(error);
}