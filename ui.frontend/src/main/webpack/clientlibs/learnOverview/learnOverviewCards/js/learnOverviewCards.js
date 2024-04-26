import { callGetSearchApiCallBlogs } from "../../learnosearchcmp/js/api";
import { getAllCardDetails } from "../../learnosearchcmp/js/biz";

document.addEventListener('DOMContentLoaded', function () {
    // $('.learnOverview__cards_section').each(function () {
    //     var self = $('.others_section-load_more.viewMore');
    //     let wrapperId = $(`#${$(this).attr('id')}`);
    //     let visibleCount = parseInt(wrapperId.data('count'));
    //     showMoreCard(self, visibleCount);
    // });
    viewMore();

    $('[data-video-link]').each(function () {
        let videoLink = $(this).data('video-link');
        if (!videoLink.includes('https://www.youtube.com/embed/')) {
            let youtubeLink = 'https://www.youtube.com/embed/' + videoLink;
            $(this).attr('data-video-link', youtubeLink);
        }
    });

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

                    getAllCardDetails(dataDetails, '', identifier, visibleCount);
                    showMoreCard(self, visibleCount);

                }).catch(function (error) {
                    console.error(error);
                });
            }
            showMoreCard(self, visibleCount);
        });
    });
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
    } else {
        self.addClass('dsp-block').removeClass('dsp-none'); // Add dsp-none class to the Load More button
    }
}