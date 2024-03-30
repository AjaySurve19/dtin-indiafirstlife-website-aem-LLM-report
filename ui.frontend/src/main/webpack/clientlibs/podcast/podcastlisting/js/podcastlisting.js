import { callPodcastSearchAPI } from './api';
import { podcastCardsHtmlTemplate } from './render'

document.addEventListener('DOMContentLoaded', function () {
    clearLocalStoragePodcastData();
    loadMoreButtonClickEvent();
    searchButtonClickEvent();

    // Get the current URL
    const currentUrlPage = window.location.href;

    // Create a URLSearchParams object with the query parameters
    const searchParamsPage = new URLSearchParams(new URL(currentUrlPage).search);

    // Get the value of a specific query parameter
    const resultValue = searchParamsPage.get('result');

    var podcastCardData = JSON.parse(localStorage.getItem('podcastData'));

    if (resultValue !== "" && resultValue !== undefined && resultValue !== null) {
        if (podcastCardData != undefined && podcastCardData != "" && podcastCardData != null) {
            podcastCardsHtmlTemplate(podcastCardData, resultValue);
        } else {
            callPodcastSearchAPI(resultValue);
        }
    }
});

/* Load More Button Click Event */
function loadMoreButtonClickEvent() {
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
            var podcastCardData = JSON.parse(localStorage.getItem('podcastData'));
            if (podcastCardData != undefined && podcastCardData != "" && podcastCardData != null) {
                podcastCardsHtmlTemplate(podcastCardData,'');
            } else {
                callPodcastSearchAPI('');
            }
            if (window.matchMedia("(max-width: 767px)").matches) {
                if (document.querySelector('#podcastcards') != null) {
                    $('html, body').animate({
                        'scrollTop': ($("#podcastcards").offset().top - 100)
                    }, 500);
                }
            } else {
                if (document.querySelector('#podcastcards') != null) {
                    $('html, body').animate({
                        'scrollTop': ($("#podcastcards").offset().top - 400)
                    }, 500);
                }
            }
        });
    }
}

/* Clear Local Storage podcastData*/
function clearLocalStoragePodcastData() {
    var podcastCardData = JSON.parse(localStorage.getItem('podcastData'));
    if (podcastCardData != undefined && podcastCardData != "" && podcastCardData != null) {
        localStorage.removeItem('podcastData');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const inputElement = document.querySelector('.learn-bannersearch-input');
    const cardsWrapper = document.querySelector('.podcastlisting__cards_section .cards_wrapper');
  
    inputElement.addEventListener('input', function() {
      const immediateChild = cardsWrapper.firstElementChild;
      if (immediateChild) {
        immediateChild.style.display = 'none';
      }
    });
  });