/* Analytics Integration */
import { tabInteraction } from '../../../analytics/js/data-layer';
import { ctaInteraction } from '../../../analytics/js/data-layer';

try {
    var readMoreButton = document.querySelector('.left_right_section .right_container .button_noBg a');

    if (readMoreButton) {
        readMoreButton.addEventListener('click', function (event) {
            var ctaText = event.target.textContent.trim();
            var ctaTitle = event.target.closest('.left_right_section').querySelector('.left_container .big_title p').textContent.trim();
            ctaInteraction(ctaText, ctaTitle, 'awards', '');
        });
    }

} catch (err) {
    console.error("analytics failed" + err.message);
}