import { ctaInteraction } from '../../../analytics/js/data-layer';

//Podcast Load More CTA Analytics Start

try{
    var podcastLoadMore = document.querySelectorAll('.podcastlisting__cards_section .load-more-wrap .load-morebtn');
    podcastLoadMore.forEach(function(element){
        element.addEventListener('click', function(e){
                var ctaText = e.currentTarget.innerText.trim();
                var ctaTitle = e.currentTarget.closest(".podcastlisting__cards_section").querySelector(".heading_wrapper .learnOverview__cards_title").innerText.trim();
                var componentName = "podcast list";
                var productId='';
                ctaInteraction(ctaText,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.log('Element not found', error);
}

//Podcast Load More CTA Analytics End