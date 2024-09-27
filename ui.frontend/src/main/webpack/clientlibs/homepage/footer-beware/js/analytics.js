/* Analytics Integration */
import { socialmediaiconClick } from '../../../analytics/js/data-layer';

try {
    var socialMedia = document.querySelectorAll('.footer-bewarebg .text p a');

    if (socialMedia.length > 0) {
        socialMedia.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var urlHost = getDomainFromUrl(event.target.closest('a').href);
                var iconName = urlHost.split('.')[1];
                var ctaTitle = event.currentTarget.closest(".text").querySelector("p").innerText.trim();
                socialmediaiconClick(iconName, ctaTitle, 'follow us', ' ')
            });
        });
    }

    function getDomainFromUrl(url) {
        const parsedUrl = new URL(url);
        console.log(parsedUrl);
        return parsedUrl.hostname;
    }


} catch (err) {
    console.error("Analytics Failed" + err.message);
}