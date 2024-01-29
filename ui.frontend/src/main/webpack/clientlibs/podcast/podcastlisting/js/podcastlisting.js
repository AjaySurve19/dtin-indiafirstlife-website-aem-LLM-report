import { callPodcastSearchAPI } from './api'

document.addEventListener('DOMContentLoaded', function () {
    loadMoreButtonClickEvent();
    searchButtonClickEvent();
});

/* $(".load-morebtn").click(function (e) {
    var hiddenCards = document.querySelectorAll('.card');
    var cardsshow = parseInt(document.querySelector(".podcastload").value); var currentcard = 1;
    for (var i = 0; i < hiddenCards.length; i++) {

        if ((hiddenCards[i].style.display == 'none')) {
            if (currentcard <= cardsshow)
                hiddenCards[i].style.display = 'flex';
            currentcard++
        }

    }
    var total = 1;
    for (var j = 0; j < hiddenCards.length; j++) {
        if ((hiddenCards[j].style.display != 'none') || hiddenCards[1].style.display()) {
            total++
        }
        if (total == hiddenCards.length) {
            document.querySelector(".load-morebtn").style.display = "none"
        }
    }

}); */

/* Load More Button Click Event */
function loadMoreButtonClickEvent(){
    document.querySelector(".load-morebtn").addEventListener("click", function (e) {
        var hiddenCards = document.querySelectorAll('.card');
        var cardsshow = parseInt(document.querySelector(".podcastload").value); 
        var currentcard = 1;
    
        for (var i = 0; i < hiddenCards.length; i++) {
            if (hiddenCards[i].style.display === 'none') {
                if (currentcard <= cardsshow) {
                    hiddenCards[i].style.display = 'flex';
                }
                currentcard++;
            }
        }
    
        var total = 0;
        for (var j = 0; j < hiddenCards.length; j++) {
            if (hiddenCards[j].style.display !== 'none' || hiddenCards[j].style.display === '') {
                total++;
            }
        }
    
        if (total === hiddenCards.length) {
            document.querySelector(".load-morebtn").style.display = "none";
        }
    });
}


/* search Button Click Event */
function searchButtonClickEvent() {
    var searchButton = document.querySelector('.learno-ipbtn-wrapper .learnoview-bannerbtn');
    if (searchButton) {
        searchButton.addEventListener('click', function () {
            callPodcastSearchAPI();
        });
    }
}