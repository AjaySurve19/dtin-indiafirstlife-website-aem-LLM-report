import { rendercards } from './render';

document.addEventListener('DOMContentLoaded', function () {
    clickEventSearchButton();
});

function clickEventSearchButton(){
    var searchButton = document.querySelector('.download_period-main-container .download_period-wrapper .search-button');
    if (searchButton) {
        searchButton.addEventListener('click', function (event) {
            rendercards(event, '');
        });
    }
}