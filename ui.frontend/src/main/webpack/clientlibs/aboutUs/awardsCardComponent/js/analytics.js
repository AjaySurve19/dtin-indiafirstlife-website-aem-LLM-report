/* Analytics Integration */
import { filterAppy } from '../../../analytics/js/data-layer';
import { knowledgecenterInteraction } from '../../../analytics/js/data-layer';

try {
    var yeardropdowns = document.querySelectorAll('.awards-desc-cards .years_dropdown_section .year-dropdown .dropdown-content li');

    if (yeardropdowns.length > 0) {
        yeardropdowns.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var filterValue = event.target.textContent.trim();

                filterAppy(filterValue, '', 'year dropdown', '');
            });
        });
    }
} catch (err) {
    console.error("Analytics Failed" + err.message);
}

try {
    var readMoreButtons = document.querySelectorAll('.awards_card_container .teaser-with-picture-tag .cmp-teaser__action-link');

    if (readMoreButtons.length > 0) {
        readMoreButtons.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var tabTitle = document.querySelector('.learnbannerfilter li.active a').textContent.trim();
                var ctaText = event.target.textContent.trim().replace(/\n/g, ' ').replace(/  +/g, ' ');
                var blogTitle = event.target.closest('.teaser-with-picture-tag').querySelector('.cmp-teaser__title').textContent.trim();

                knowledgecenterInteraction(tabTitle, ctaText, blogTitle, 'investment', 'titles and awards', '');
            });
        });
    }
} catch (err) {
    console.error("Analytics Failed" + err.message);
}
