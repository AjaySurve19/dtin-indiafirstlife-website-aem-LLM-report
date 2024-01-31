/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';

try {
    var readMoreButton = document.querySelectorAll('.why_choose_section .left_right_section .right_container .button_withIcon .cmp-button');

    if (readMoreButton.length > 0) {
        readMoreButton.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var ctaText = event.target.textContent.trim();
                var ctaTitle = event.target.closest(".left_right_section").querySelector('.left_container .cmp-teaser__content .cmp-teaser__title').textContent.trim().replace(/\n/g, ' ');
                ctaInteraction(ctaText, ctaTitle, 'Why should you choose India First Life?', '');
            });
        });
    }

} catch (err) {
    console.error("Analytics Failed" + err.message);
}
