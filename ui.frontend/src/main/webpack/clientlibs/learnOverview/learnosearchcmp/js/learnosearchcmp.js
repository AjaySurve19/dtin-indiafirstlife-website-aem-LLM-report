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
            $('.modelData').removeClass('dsp-none');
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

    $('.learnoview-bannerbtn').on('click', function () {
        let inputValue = $(this).prev().find('.learn-bannersearch-input').val().toLowerCase().trim();

        callGetSearchApiCallBlogs().then(function (res) {
            // console.log(res)
            let dataDetails = res?.details;

            $('.learno-tabs a').each(function () {
                const href = $(this).attr('href');
                if (href) {
                    try {
                        const updatedHref = new URL(href, window.location.origin);
                        updatedHref.searchParams.set('result', inputValue);

                        // Set the updated href to the <a> element without converting to string
                        $(this).attr('href', updatedHref.href);
                    } catch (error) {
                        console.error('Error processing URL:', error);
                    }
                }
            });

            getAllCardDetails(dataDetails, inputValue);
        })
            .catch(function (error) {
                console.error(error);
            });
    })


    if (resultValue !== "" && resultValue !== undefined && resultValue !== null) {
        callGetSearchApiCallBlogs().then(function (res) {
            // console.log(res)
            let dataDetails = res?.details;

            getAllCardDetails(dataDetails, resultValue);
        })
            .catch(function (error) {
                console.error(error);
            });
    }


    $('.learn-bannersearch-input').on('input', function () {
        if ($(this).val().length == "") {
            $('.apiData').remove();
            $('.modelData').removeClass('dsp-none');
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

// Function to handle search and show/hide elements
function searchAndFilter(searchTerm) {
    // Convert search term to lowercase for case-insensitive comparison
    searchTerm = searchTerm.toLowerCase();

    // Variable to track if any content was shown
    var contentShown = false;

    // Loop through each innerTab_table-content
    $('.apiData .card').each(function () {
        var content = $(this).text().toLowerCase(); // Use $(this) to reference the current element
        // Check if search term exists in the content of the current element
        if (content.includes(searchTerm)) {
            $(this).show(); // Show the current content if the search term is found
            contentShown = true; // Set the flag to true
        } else {
            $(this).hide(); // Hide the current content if the search term is not found
        }
    });

    // Check if any content was shown
    if (!contentShown) {
        // If no content was shown, display "No results found" message
        $('#noResultsMessage').show();
    } else {
        // If content was shown, hide "No results found" message
        $('#noResultsMessage').hide();
    }
}