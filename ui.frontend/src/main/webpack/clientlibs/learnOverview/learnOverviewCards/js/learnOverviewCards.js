import { callGetSearchApiCallBlogs } from "../../learnosearchcmp/js/api";
import { getAllCardDetails } from "../../learnosearchcmp/js/biz";

document.addEventListener('DOMContentLoaded', function () {
    viewMore();
});


function viewMore() {
    $('.learnOverview__cards_section').each(function () {
        let wrapperId = $(`#${$(this).attr('id')}`);
        let visibleCount = parseInt(wrapperId.data('count'));
        let identifier = wrapperId.data('identifier');
        let loadMoreBtn = $(this).find('.viewMore'); // Store reference to the Load More button

        loadMoreBtn.on('click', function (e) {
            let self = $(this); // Store reference to the clicked Load More button

            // Check if API call has already been initiated
            if (!self.hasClass('loading')) {
                self.addClass('loading'); // Add loading class to indicate API call initiation

                callGetSearchApiCallBlogs(wrapperId).then(function (res) {
                    let dataDetails = res?.details;

                    getAllCardDetails(dataDetails, '', identifier);
                    showMoreCard(self, visibleCount);

                }).catch(function (error) {
                    console.error(error);
                });
            }
            showMoreCard(self, visibleCount);
        });
    });
}

function renderViewMoreCards(dataDetails, wrapperId) {

    dataDetails.forEach(function (cardDetails) {
        wrapperId.find('.cards_wrapper').append(generateCardHTML(cardDetails));
    })

}

function generateCardHTML(data) {
    let featuredImage = data.featuredImage ? data.featuredImage : '';
    let pageUrl = data.pageurl ? data.pageurl : '';
    let title = data.blogtitle ? data.blogtitle : data.podcasttitle ? data.podcasttitle : '';
    let authorName = data.authorName ? data.authorName : data.poddesc ? data.poddesc : '';
    let blogDate = data.blog_date ? data.blog_date : data.podcastdate ? data.podcastdate : '';
    let viewcount = data.hasOwnProperty("viewcount") && data.viewcount != '' ? '• ' + data.viewcount + ' Views' : '';
    let blogDesc = data.blog_desc ? data.blog_desc : '';
    let podcastaudio = data.podcastaudio ? data.podcastaudio : '';

    if ((featuredImage || pageUrl || title || authorName || blogDate || viewcount || blogDesc || podcastaudio)) {
        return `
            <a class="card dsp-none" href="${pageUrl}.html">
                <div class="card_img-section card_video-section">
                    <img src="${featuredImage}" alt="card-image" class="card-img">
                    <video width="411" controls class="card-video ${data.podcastaudio ? data.podcastaudio : 'dsp-none'}">
                        <source src="${podcastaudio}" type="video/mp4">
                    </video>
                </div>
                <div class="card_content-section">
                    <span class="card_title">${title}</span>
                    <div class="card-details">
                        <span>By ${authorName}</span>
                        <span>• ${blogDate}</span>
                        <span> ${viewcount} Views</span>
                    </div>
                    <div class="card-description">
                        <p>${blogDesc}</p>
                    </div>
                </div>
            </a>`;
    } else {
        return "";
    }
}

function showMoreCard(self, visibleCount) {
    let ele = self.prev().children('.dsp-none'); // Select only hidden elements
    let batchSize = 6; // Number of elements to show per click

    // Loop through the elements to show
    for (let i = 0; i < batchSize && ele.length > 0; i++) {
        $(ele[i]).removeClass('dsp-none'); // Remove dsp-none class from hidden element
    }

    // Update the result count
    visibleCount += batchSize;

    // Hide the Load More button if no hidden elements left
    if (self.prev().children('.dsp-none').length === 0) {
        self.addClass('dsp-none').removeClass('dsp-block'); // Add dsp-none class to the Load More button
    }
}