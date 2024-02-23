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

});
// Function to handle search and show/hide elements
function searchAndFilter(searchTerm) {
    // Convert search term to lowercase for case-insensitive comparison
    searchTerm = searchTerm.toLowerCase();

    // Loop through each innerTab_table-content
    $('.innerTab_table-content').each(function () {
        var content = $(this).find('.innerTab_table-title').text().toLowerCase();
        // Check if search term exists in the content
        if (content.includes(searchTerm)) {
            $(this).show(); // Show the content if found
        } else {
            $(this).hide(); // Hide the content if not found
        }
    });
}