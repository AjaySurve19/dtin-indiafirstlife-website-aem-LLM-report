import { ctaInteraction } from '../../../analytics/js/data-layer';

//Podcast play Button CTA Analytics Start

try{
    var podcastPlay = document.querySelectorAll('.podcast_details-leftContainer .podcast_audio #playPause');
    podcastPlay.forEach(function(element){
        element.addEventListener('click', function(e){
                var ctaText = "play icon";
                var podcastName = e.currentTarget.closest(".podcast_details-leftContainer").querySelector(".podcast_titleDesc .podcast_title").innerText.trim();
                var ctaTitle = e.currentTarget.closest(".podcast_details-wrapper").querySelector(".podcast_details-title").innerText.trim();
                var componentName = "podcast";
                var productId='';
                podcastPlay(ctaText,podcastName,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.log('Element not found', error);
}

//Podcast play Button CTA Analytics End

//Podcast Share Button Analytics Start

try{
    var podcastShareButton = document.querySelectorAll('.podcast_details-leftContainer .podcast_audio #playPause');
    podcastShareButton.forEach(function(element){
        element.addEventListener('click', function(e){
                var ctaText = "play icon";
                var podcastName = e.currentTarget.closest(".podcast_details-leftContainer").querySelector(".podcast_titleDesc .podcast_title").innerText.trim();
                var ctaTitle = e.currentTarget.closest(".podcast_details-wrapper").querySelector(".podcast_details-title").innerText.trim();
                var componentName = "podcast";
                var productId='';
                podcastPlay(ctaText,podcastName,ctaTitle,componentName,productId);
        });
    });
} catch(error){
    console.log('Element not found', error);
}

//Podcast Share Button Analytics End