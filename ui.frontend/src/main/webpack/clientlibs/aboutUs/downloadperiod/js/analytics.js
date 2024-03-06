/* Analytics Integration */
import { inputfieldInteraction } from '../../../analytics/js/data-layer';
import { internalSearch } from '../../../analytics/js/data-layer';
import { pdfcardClick } from '../../../analytics/js/data-layer';
import { filterAppy } from '../../../analytics/js/data-layer';

try {
    var searchInput = document.querySelector('.download_period-wrapper .upperLayer_flex .leftSideInput .input_wrapper .searchbox-wrap input');
    var searchButton = document.querySelector('.download_period-wrapper .upperLayer_flex .leftSideInput .input_wrapper .search-button');    
    var pdfCards = document.querySelectorAll('.download_period-wrapper .lowerLayer_flex a');
    var selectMonthYear = document.querySelectorAll('.download_period-wrapper .rightSideInput .input_wrapper .year-dropdown .dropdown-content li')

    if (searchInput) {
        searchInput.addEventListener('focusout', function (event) {
            var searchTerm = event.target.closest('.input_wrapper').querySelector('.searchbox-wrap input').value;
            var componentName = event.target.closest('.download_section_bg').querySelector('.downloadperiod .download_period-main-container .download_period-tab-wrap .download_period-link.active-tab').textContent.trim();
            if(searchTerm != '')
                inputfieldInteraction(searchTerm, componentName, '');
        });
    }

    if (searchButton) {
        searchButton.addEventListener('click', function (event) {
            var searchTerm = event.target.closest('.input_wrapper').querySelector('.searchbox-wrap input').value;
            var componentName = event.target.closest('.download_section_bg').querySelector('.downloadperiod .download_period-main-container .download_period-tab-wrap .download_period-link.active-tab').textContent.trim();
            if(searchTerm != '')
                internalSearch(searchTerm, componentName, '');
        });
    }

    if (pdfCards.length > 0) {
        pdfCards.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var pdfTitle = event.target.closest('.pdfCard_redirect').querySelector('.pdfCard_title').textContent.trim().replace(/\n/g, ' ').replace(/  +/g, ' ');
                var tabTitle = event.target.closest('.download_period-main-container').querySelector('.download_period-tab-wrap .download_period-link.active-tab').textContent.trim();
                pdfcardClick(pdfTitle,tabTitle,'download section',' ');
            });
        });
    }
    
    if (selectMonthYear.length > 0) {
        selectMonthYear.forEach(function (element) {
            element.addEventListener('click', function (event) {
                var filterValue = event.target.textContent.trim();
                var ctaTitle = event.target.closest('.input_wrapper').querySelector('label').textContent.trim();
                filterAppy(filterValue,ctaTitle,'download section','');
            });
        });
    }
} catch (err) {
    console.error("analytics failed" + err.message);
}