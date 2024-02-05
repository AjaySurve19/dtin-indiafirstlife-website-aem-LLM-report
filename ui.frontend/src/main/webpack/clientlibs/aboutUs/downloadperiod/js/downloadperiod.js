import { rendercards } from './render';

document.addEventListener('DOMContentLoaded', function () {
    clickEventSearchButton();
});

function clickEventSearchButton(){
    var searchButton = document.querySelector('.about_tabs_wrapper .cmp-tabs__tabpanel--active .download_period-wrapper .search-button');
    if (searchButton) {
        searchButton.addEventListener('click', function (event) {
            rendercards(event, '');
        });
    }
}