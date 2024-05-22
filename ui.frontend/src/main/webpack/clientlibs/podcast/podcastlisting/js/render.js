import { replaceDomain } from "../../../common/common-style/js/replace-domain";

export function podcastCardsHtmlTemplate(allCardsData, searchInputValue) {
    var podcastCardsWrapper = document.querySelector('.podcastlisting__cards_section .cards_wrapper');
    podcastCardsWrapper.innerHTML = "";
    allCardsData.forEach(function (eachCardData) {

        callRenderPodcastCardOnSearch(eachCardData, searchInputValue);

    });

    /* search result empty */
    if (podcastCardsWrapper.querySelectorAll('.card').length == 0) {
        podcastCardsWrapper.innerHTML = '<p>No records found</p>';
    }

    /* hide cards and load more show hide */
    if (podcastCardsWrapper.querySelectorAll('.card').length > 9) {
        document.querySelector('.podcastlisting__cards_section .load-more-wrap').style.display = 'flex';
        podcastCardsWrapper.querySelectorAll('.card').forEach(function (eachElement, index) {
            if (index > 8) {
                eachElement.style.display = 'none';
            }
        });
    } else {
        document.querySelector('.podcastlisting__cards_section .load-more-wrap').style.display = 'none';
    }
}

/* Call renderPodcastCards on search Button Click Start */
function callRenderPodcastCardOnSearch(eachCardData, searchInputValue) {
    var podcastCardsWrapper = document.querySelector('.podcastlisting__cards_section .cards_wrapper');
    var podcasttitle = eachCardData.podcasttitle.toLowerCase();
    var poddesc = eachCardData.poddesc.toLowerCase();
    var serachText = document.querySelector('.learno-ipbtn-wrapper .learn-bannersearch-input').value.trim();
    if (serachText == "") {
        serachText = searchInputValue
    }
    const serachTextArray = serachText.split(" ");
    var searchTextPdf;
    serachTextArray.forEach(function (word) {
        searchTextPdf = (podcasttitle).includes(word.toLowerCase()) || (poddesc).includes(word.toLowerCase());
    });
    /* checks is searched text is present or not */
    if (searchTextPdf) {
        podcastCardsWrapper.innerHTML += renderPodcastCards(eachCardData);
    }
}
/* Call renderPodcastCards on search Button Click End */

/* render Podcast Card Start */
function renderPodcastCards(cardData) {

    var podcastdate = cardData.podcastdate ? cardData.podcastdate : "";
    var podcastepisode = cardData.podcastepisode ? cardData.podcastepisode : "";
    var podcastimage = cardData.podcastimage ? cardData.podcastimage : "";
    var podcasttitle = cardData.podcasttitle ? cardData.podcasttitle : "";
    var poddesc = cardData.poddesc ? cardData.poddesc : "";
    var url = cardData.url ? cardData.url : "";
    var viewcount = "";
    if (cardData.hasOwnProperty("viewcount")) {
        viewcount = +cardData.viewcount ? + cardData.viewcount + " Views" : "";
    }


    var podcastCardHTML = '<a href="' + replaceDomain(url) + '" class="card">' +
        '       <div class="card_img-section card_video-section">' +
        '           <img src="' + podcastimage + '" alt="card-image" class="card-img">' +
        '       </div>' +
        '       <div class="card_content-section">' +
        '           <div class="card-tag">' +
        '               <span class="tag-text">' + podcastepisode + '</span>' +
        '           </div>' +
        '           <span class="card_title">' + podcasttitle + '</span>' +
        '           <div class="card-details">' +
        '               <span>' + poddesc + '</span>' +
        '               <span>• ' + podcastdate + '</span>' +
        '               <span>• ' + viewcount + '</span>' +
        '           </div>' +
        '           <div class="card-button">' +
        '               <button class="card_button-btn"><span class="card_button-text">Read More</span></button>' +
        '           </div>' +
        '       </div>' +
        '    </a>';

    return podcastCardHTML;
}
/* render Podcast Card End */