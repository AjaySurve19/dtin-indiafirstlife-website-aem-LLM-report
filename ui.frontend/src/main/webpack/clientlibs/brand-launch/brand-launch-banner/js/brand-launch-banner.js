import { playvideoInitiate } from '../../../analytics/js/data-layer';
// Brand Launch Video analytics START

try{
    var brandLaunchVideo = document.querySelectorAll('.bl-banner .bl-banner-video-card[data-video-link]');
    if(brandLaunchVideo){
        brandLaunchVideo.forEach(function (btn) {    
            btn.addEventListener('click', function(e){
                var videoName = e.currentTarget?.dataset?.videoAnalyticsTitle ? e.currentTarget?.dataset?.videoAnalyticsTitle?.trim() : e.currentTarget.querySelector('.bl-banner-video-card-title-text').innerText.trim();
                var componentName = 'banner video';
                var productId='';
                playvideoInitiate(videoName,componentName,productId);
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

// Brand Launch Video analytics END