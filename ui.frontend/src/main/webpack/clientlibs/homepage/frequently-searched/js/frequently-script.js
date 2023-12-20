/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';

document.addEventListener("DOMContentLoaded",function () {
    var tabs = document.querySelectorAll(".frequently-searched-main .cmp-container .fs-main .button");
    var buttons = document.querySelector(".frequently-searched-main .cmp-container .fs-view-all-button");

    // Check if there are more than 14 tabs and set the initial display
    if (tabs.length > 14) {
        buttons.style.display = 'block';
    } else {
        buttons.style.display = 'none';
    }

    // Set the initial number of visible tabs
    var visibleTabs = 14;

    // Function to toggle visibility of tabs
    function toggleTabs() {
        for (var i = 0; i < tabs.length; i++) {
            tabs[i].style.display = i < visibleTabs ? 'block' : 'none';
        }
    }

    // Show more button click event
    buttons.addEventListener('click', function (event) {
        // Toggle between show more and show less
        if (visibleTabs === 14) {
            visibleTabs = tabs.length;
            buttons.innerHTML = '<div class="button fs-view-all-button">' +
                                '<button type="button" id="button-d3863e461e" class="cmp-button" data-cmp-clickable="" data-cmp-data-layer="{&quot;button-d3863e461e&quot;:{&quot;@type&quot;:&quot;ifliwebsite/components/button&quot;,&quot;repo:modifyDate&quot;:&quot;2023-11-30T08:31:52Z&quot;,&quot;dc:title&quot;:&quot;View All&quot;}}">' +
                                '<span class="cmp-button-less">View Less</span>' +
                                '</button>' +
                                '</div>';
        } else {
            visibleTabs = 14;
            buttons.innerHTML = '<div class="button fs-view-all-button">' +
                                '<button type="button" id="button-d3863e461e" class="cmp-button" data-cmp-clickable="" data-cmp-data-layer="{&quot;button-d3863e461e&quot;:{&quot;@type&quot;:&quot;ifliwebsite/components/button&quot;,&quot;repo:modifyDate&quot;:&quot;2023-11-30T08:31:52Z&quot;,&quot;dc:title&quot;:&quot;View All&quot;}}">' +
                                '<span class="cmp-button__text">View All</span>' +
                                '</button>' +
                                '</div>';
        }

        // Toggle visibility of tabs
        toggleTabs();

        /* Analytics Integration Start*/
        try {
            var ctaText = event.target.textContent.trim();
            var ctaTitle = document.querySelector('.frequently-searched-main .cmp-teaser__pretitle').textContent.trim();
            ctaInteraction(ctaText,ctaTitle,'frequently searched topics',' ')
        } catch (err) {
            console.error("Analytics Failed" + err.message);
        }
        /* Analytics Integration End*/
    });

    // Initially show/hide tabs based on the count
    toggleTabs();
})
