import { podcastPlay } from '../../../analytics/js/data-layer';
import { podcastClick } from '../../../analytics/js/data-layer';

//Podcast play Button CTA Analytics Start

try{
    var podcastPlayButton = document.querySelectorAll('.podcast_details-leftContainer .podcast_audio #playPause');
    podcastPlayButton.forEach(function(element){
        element.addEventListener('click', function(e){
                var ctaText = "play icon";
                var podcastName = e.currentTarget.closest(".podcast_details-wrapper").querySelector(".podcast_details-title .podcast_titleDesc .podcast_title").innerText.trim();
                var ctaTitle = e.currentTarget.closest(".podcast_details-wrapper").querySelector(".podcast_details-title .podcast-episode__wrap h2").innerText.trim();
                var componentName = "podcast";
                var productId='';
                podcastPlay(ctaText,podcastName,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Podcast play Button CTA Analytics End

//Podcast Previous Episode Analytics Start

try{
    var podcastPrevEp = document.querySelectorAll('.podcast_details-rightContainer .previous_podcast-wrapper .podcast_card');
    podcastPrevEp.forEach(function(element){
        element.addEventListener('click', function(e){
                var ctaText = e.currentTarget.querySelector(".podcast_card-content .podcast_id").innerText.trim();
                var podcastName = e.currentTarget.querySelector(".podcast_card-content .podcast_title").innerText.trim();
                var ctaTitle = e.currentTarget.closest(".podcast_details-rightContainer").querySelector(".podcast_details-right_title").innerText.trim();
                var componentName = "previous podcast";
                var productId='';
                podcastClick(ctaText,podcastName,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Podcast Previous Episode Analytics EndpodcastClick