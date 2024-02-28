$(document).ready(function () {

    $('.inner-tablinks:first').addClass('activeTab');
    $('.menuTab__section .tabcontent:first').removeClass('dsp-none');
    $('.menuTab__section .tabcontent:first').addClass('dsp-flex');

    $('.inner-tablinks').click(function () {
        var tabId = $(this).attr('data-tab');

        // Hide all tab contents
        $('.menuTab__section .tabcontent').addClass('dsp-none');
        $('.menuTab__section .tabcontent').removeClass('dsp-flex');

        // Remove 'activeTab' class from all tab buttons
        $('.inner-tablinks').removeClass('activeTab');

        // Show the clicked tab content
        $('#' + tabId).removeClass('dsp-none');
        $('#' + tabId).addClass('dsp-flex');

        // Add 'activeTab' class to the clicked tab button
        $(this).addClass('activeTab');
    });

    // Trigger search on keyup in the search input field with minimum 2 characters
    $('.sitemapSearch-input').keyup(function () {
        var searchTerm = $(this).val(); // Get the search term from input field
        // Check if the search term has a minimum of two characters
        if (searchTerm.length >= 2) {
            searchAndFilter(searchTerm); // Call search function with the search term
        } else {
            // If the search term has less than two characters, clear the search results
            $('.innerTab_table-content').show(); // Show all contents
        }
    });

    $('.sitemapSearch-btn').click(function () {
        var searchTerm = $('.sitemapSearch-input').val(); // Get the search term from input field
        // Check if the search term has a minimum of two characters
        if (searchTerm.length >= 2) {
            searchAndFilter(searchTerm); // Call search function with the search term
        } else {
            // If the search term has less than two characters, clear the search results
            $('.innerTab_table-content').show(); // Show all contents
        }
    });


});

// Function to handle search and show/hide elements
function searchAndFilter(searchTerm) {
    // Convert search term to lowercase for case-insensitive comparison
    searchTerm = searchTerm.toLowerCase();

    // Variable to track if any content was shown
    var contentShown = false;

    // Loop through each innerTab_table-content
    $('.innerTab_table-content').each(function () {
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

document.addEventListener("DOMContentLoaded", function () {
    var tabs = document.querySelectorAll('.cmp-tabs__tab');
    var menuTab = document.querySelector('.menuTab');

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) {
                t.classList.remove('activeTab');
            });
            tab.classList.add('activeTab');
            menuTab.scrollLeft = tab.offsetLeft - (menuTab.offsetWidth - tab.offsetWidth) / 2;
        });
    });
});

