/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';

try {
    var buyOnline = document.querySelector(".contact-info-main .buy-online-container .text-num-wrapper a");
    var talkTo = document.querySelector(".contact-info-main .talk-to-container .text-num-wrapper .buy-number-txt");
    var connectUs = document.querySelector(".contact-info-main .connect-us-container .text-num-wrapper a");

    if (buyOnline) {
        buyOnline.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            ctaInteraction(ctaText, ' ', 'contact info', ' ');
        });
    }

    if (talkTo) {
        talkTo.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            ctaInteraction(ctaText, ' ', 'contact info', ' ');
        });
    }

    if (connectUs) {
        connectUs.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            ctaInteraction(ctaText, ' ', 'contact info', ' ');
        });
    }
} catch (err) {
    console.error("analytics Failed" + err.message)
}