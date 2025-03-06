import { callGetSearchApiCallBlogs } from './api';
import { getAllCardDetails } from './biz';

var imgElement = document.querySelector('.right-icon-place');
var emailElements = document.querySelector(".learn-bannersearch-input");


if (emailElements) { // Check if the element is found
    emailElements.addEventListener("input", function (event) {
        // Check if the input has a value
        if (emailElements.value.trim() !== '') {
            imgElement.style.display = 'block'; // Display the cross image

        } else {
            imgElement.style.display = 'none';  // Hide the cross image
        }
    });
}


if (imgElement != null) {
    imgElement.addEventListener('click', function (event) {
        // Clear the input value
        imgElement.style.display = 'none';
        if (document.querySelector('.learn-bannersearch-input') != null) {

            document.querySelector('.learn-bannersearch-input').value = "";
            $('.apiData').remove();
            $('.cloned').removeClass('dsp-none');
        }
    });
}

$(document).ready(function () {

    // Get the current URL
    const currentUrl = window.location.href;

    // Create a URLSearchParams object with the query parameters
    const searchParams = new URLSearchParams(new URL(currentUrl).search);

    // Get the value of a specific query parameter
    const resultValue = searchParams.get('result');
    $('.learn-bannersearch-input')[0].value = resultValue;
    if (resultValue !== "" && resultValue !== undefined && resultValue !== null) {
        $('.loader-wrapper').removeClass('dsp-none');
        $('.learnOverview__cards_section').each(function () {
            let currentElement = $(this);
            let identifier = currentElement.data('identifier');
            let visibleCount = currentElement.data('count');
            callGetSearchApiCallBlogs(currentElement).then(function (res) {
                // console.log(res)
                $('.loader-wrapper').addClass('dsp-none');
                let dataDetails = res?.details;

                getAllCardDetails(dataDetails, resultValue, identifier, visibleCount);
            }).catch(function (error) {
                console.error(error);
            });
        })
    }

    $('.learnoview-bannerbtn').on('click', function () {
        $('.loader-wrapper').removeClass('dsp-none');
        let inputValue = $(this).prev().find('.learn-bannersearch-input').val().toLowerCase().trim();

        $('.learnOverview__cards_section').each(function () {
            let currentElement = $(this);
            let identifier = currentElement.data('identifier');
            let visibleCount = currentElement.data('count');
            callGetSearchApiCallBlogs(currentElement).then(function (res) {
                $('.loader-wrapper').addClass('dsp-none');
                // console.log(res)
                let dataDetails = res?.details;

                // $('.learno-tabs a').each(function () {
                //     const href = $(this).attr('href');
                //     if (href) {
                //         try {
                //             const updatedHref = new URL(href, window.location.origin);
                //             updatedHref.searchParams.set('result', inputValue);

                //             // Set the updated href to the <a> element without converting to string
                //             $(this).attr('href', updatedHref.href);
                //         } catch (error) {
                //             console.error('Error processing URL:', error);
                //         }
                //     }
                // });

                getAllCardDetails(dataDetails, inputValue, identifier, visibleCount);
            }).catch(function (error) {
                console.error(error);
            });
        })

    })


    $('.learn-bannersearch-input').on('input', function () {
        if ($(this).val().length == "") {
            $('.apiData').remove();
            $('.cards_wrapper').removeClass('dsp-none');
            if ($('.checked').length > 0) {
                $('.viewMore').removeClass('dsp-none').addClass('dsp-block');
            } else {
                $('.viewMore').removeClass('dsp-block').addClass('dsp-none');
            }
        } else {
            // var searchTerm = $(this).val(); // Get the search term from input field
            // // Check if the search term has a minimum of two characters
            // if (searchTerm.length >= 2) {
            //   searchAndFilter(searchTerm); // Call search function with the search term
            // } else {
            //   // If the search term has less than two characters, clear the search results
            //   $('.apiData .card').show(); // Show all contents
            // }
        }
    })

})

export function videopopupreinit() {
    // Open the video popup
    function openPopup(link) {
        const videoPopupIframe = document.querySelector('#videoPopup iframe');
        videoPopupIframe.setAttribute('src', link);
        document.querySelector('#videoPopup').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Close the video popup 
    function closePopup() {
        const videoPopupIframe = document.querySelector('#videoPopup iframe');
        videoPopupIframe.setAttribute('src', '');
        document.getElementById('videoPopup').style.display = 'none';
        document.body.style.overflow = 'visible';
    }

    // Close the video popup if the overlay is clicked
    window.addEventListener('click', function (event) {
        if (event.target === document.getElementById('videoPopup')) {
            closePopup();
        }
    });

    // Add onclick functionality for elements with the data-video-link attribute
    document.querySelectorAll('[data-video-link]').forEach(function (element) {
        element.onclick = function (e) {
            var link = e.currentTarget.getAttribute('data-video-link');
            openPopup(link);
        };
    });
}