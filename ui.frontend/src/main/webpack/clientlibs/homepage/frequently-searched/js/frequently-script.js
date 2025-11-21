/* Analytics Integration */
import { ctaInteraction } from '../../../analytics/js/data-layer';

document.addEventListener("DOMContentLoaded", function () {
    var tabs = document.querySelectorAll(".frequently-searched-main .cmp-container .fs-main .button");

    function toggleButtonsDisplay(display) {
        var buttons = document.querySelector(".frequently-searched-main .cmp-container .fs-view-all-button button");
        if (buttons) {
            buttons.style.display = display;
        }
    }

    var visibleTabs = 14;
    // Check if there are more than 14 tabs and set the initial display
    if(document.querySelector(".frequently-searched-main .insurance-ki-kitab-related-tab")!=null){
        toggleButtonsDisplay(tabs.length > 6 ? 'block' : 'none');
        visibleTabs=6;
    }else{
        toggleButtonsDisplay(tabs.length > 14 ? 'block' : 'none');
    }

    // Set the initial number of visible tabs
 

    // Function to toggle visibility of tabs
    function toggleTabs() {
        for (var i = 0; i < tabs.length; i++) {
            tabs[i].style.display = i < visibleTabs ? 'block' : 'none';
        }
    }

    // Show more button click event
    document.querySelector(".frequently-searched-main .cmp-container .fs-view-all-button .cmp-button")?.addEventListener('click', function (event) {
        var buttons = document.querySelector(".frequently-searched-main .cmp-container .fs-view-all-button button");
        var defaultext = buttons.querySelector(".cmp-button__text") ? buttons.querySelector(".cmp-button__text").innerText : "View All";
        if(document.querySelector(".frequently-searched-main .insurance-ki-kitab-related-tab")!=null){
        // Toggle between show more and show less
            if (visibleTabs === 6) {
                visibleTabs = tabs.length;
                var textbtn=buttons.hasAttribute("aria-label") ? buttons.getAttribute("aria-label") : "View Less";
                buttons.innerHTML =
                    '<button type="button" id="button-d3863e461e" class="cmp-button" aria-label="' + defaultext + '">' +
                    '<span class="cmp-button-less">' +textbtn+ '</span>' +
                    '</button>';
            } else {
                visibleTabs = 6;
                
                buttons.innerHTML =
                    '<button type="button" id="button-d3863e461e" class="cmp-button" aria-label="' + defaultext + '">' +
                    '<span class="cmp-button__text">' + buttons.querySelector(".cmp-button").getAttribute("aria-label") + '</span>' +
                    '</button>';
            }
     }else{
        if (visibleTabs === 14) {
            visibleTabs = tabs.length;
            var textbtn=buttons.hasAttribute("aria-label") ? buttons.getAttribute("aria-label") : "View Less";
            buttons.innerHTML =
                '<button type="button" id="button-d3863e461e" class="cmp-button" aria-label="' + defaultext + '">' +
                '<span class="cmp-button-less">' +textbtn+ '</span>' +
                '</button>';
        } else {
            visibleTabs = 14;
            
            buttons.innerHTML =
                '<button type="button" id="button-d3863e461e" class="cmp-button" aria-label="' + defaultext + '">' +
                '<span class="cmp-button__text">' + buttons.querySelector(".cmp-button").getAttribute("aria-label") + '</span>' +
                '</button>';
        }
     }
        // Toggle visibility of tabs
        toggleTabs();

        /* Analytics Integration Start*/
        try {
            var ctaText = event.target.textContent.trim();
            var ctaTitle = document.querySelector('.frequently-searched-main .cmp-teaser__pretitle').textContent.trim();
            ctaInteraction(ctaText, ctaTitle, 'frequently searched topics', ' ')
        } catch (err) {
            console.error("Analytics Failed" + err.message);
        }
        /* Analytics Integration End*/
    });

    // Initially show/hide tabs based on the count
    toggleTabs();
});
