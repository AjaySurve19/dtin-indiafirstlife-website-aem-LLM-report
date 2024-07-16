import { tabInteraction, ctaInteraction } from "../../../analytics/js/data-layer";

document.addEventListener("DOMContentLoaded", function () {
    // Read more/less functionality
    let readMoreButtons = document.querySelectorAll(".invest-strateg-btn .cmp-button");
    readMoreButtons.forEach(function (button, index) {
        let listItems = button.parentElement.parentElement.querySelector(".invest-strateg-text .cmp-text ol").querySelectorAll("li");
        let initiallyDisplayed = 3;
        for (let i = initiallyDisplayed; i < listItems.length; i++) {
            listItems[i].style.display = "none";
        }
        button.addEventListener("click", function () {
            for (let i = initiallyDisplayed; i < listItems.length; i++) {
                listItems[i].style.display = (listItems[i].style.display === "none") ? "list-item" : "none";
            }
            if (button.textContent === "Read Less") {
                ctaInteraction(document.querySelector('.cmp-tabs__tabpanel--active .invest-strateg-tab-contnr .invest-strateg-btn  .cmp-button').innerText.trim(), document.querySelector('.investment-strategies-contnr .invest-strateg-tabs .cmp-tabs__tablist .cmp-tabs__tab--active').innerText.trim(), document.querySelector('.investment-strategies-contnr .invest-strateg-teaser .cmp-teaser__content').innerText.trim(),'','');
                button.textContent = "Read More";
            } else {
                ctaInteraction(document.querySelector('.cmp-tabs__tabpanel--active .invest-strateg-tab-contnr .invest-strateg-btn  .cmp-button').innerText.trim(), document.querySelector('.investment-strategies-contnr .invest-strateg-tabs .cmp-tabs__tablist .cmp-tabs__tab--active').innerText.trim(), document.querySelector('.investment-strategies-contnr .invest-strateg-teaser .cmp-teaser__content').innerText.trim(),'','');
                button.textContent = "Read Less";
            }
            
        });
    });

    // Tab functionality
    var tabs = document.querySelectorAll('.cmp-tabs__tab');
    var tabMenu = document.querySelector('.invest-strateg-tabs .cmp-tabs .cmp-tabs__tablist');

    var parentDiv = document.querySelector('.invest-strateg-teaser .cmp-teaser .cmp-teaser__description');

    var paragraphs = parentDiv.querySelectorAll('p');

    var innerHTMLArray = [];
    
    paragraphs.forEach(function(paragraph, index) {
        innerHTMLArray.push(paragraph.innerHTML);

        if (index < paragraphs.length - 1) {
            innerHTMLArray.push(' ');
        }
    });
    
    var combinedInnerHTML = innerHTMLArray.join('');

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) {
                t.classList.remove('activeTab');
            });
            tab.classList.add('activeTab');
            tabMenu.scrollLeft = tab.offsetLeft - (tabMenu.offsetWidth - tab.offsetWidth) / 2;
            tabInteraction(document.querySelector('.investment-strategies-contnr .invest-strateg-tabs .cmp-tabs__tablist .cmp-tabs__tab--active').innerText.trim(),combinedInnerHTML, 'Two Investment Strategies To Create Blueprints Of Your Wealth','');
        });
    });
});
