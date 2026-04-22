import { ctaInteraction } from '../../../analytics/js/data-layer';
import { podcastClick } from '../../../analytics/js/data-layer';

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
    console.error('Element not found', error);
}

//Podcast Load More CTA Analytics End

//Podcast Cards Analytics Start

try{
    var podcastCard = document.querySelectorAll('.podcastlisting__cards_section .cards_wrapper .card');
    podcastCard.forEach(function(element){
        element.addEventListener('click', function(e){
                var ctaText = e.currentTarget.querySelector(".card_content-section .card-tag").innerText.trim();
                var podcastName = e.currentTarget.querySelector(".card_content-section .card_title").innerText.trim();
                var ctaTitle = e.currentTarget.closest(".podcastlisting__cards_section").querySelector(".heading_wrapper .learnOverview__cards_title").innerText.trim();
                var componentName = "podcast list";
                var productId='';
                podcastClick(ctaText,podcastName,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Podcast Cards Analytics End