// slick for treasure content card of photos
$('.fav-top-card >.cmp-container').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    dots: false,
    infinite: false,
    arrows: true,
    responsive: [
        {
            breakpoint: 767,
            settings: {
                slidesToShow: 4,
                arrows: false,
                dots: true,
            }
        },
    ]
});


// function for tab 
document.addEventListener('DOMContentLoaded', function() {
    // Get all blue tabs and view all buttons
    const blueTabs = document.querySelectorAll('.blue-tab');
    const viewAllButtons = document.querySelectorAll('.treasure-viewall');
    const viewAllButtonsDown = document.querySelectorAll('.treasure-viewall-down');

    // Add click event listener to each blue tab
    blueTabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            // Hide all view all buttons
            viewAllButtons.forEach(button => {
                button.classList.remove('active');
            });

            // mobile view viewall btn 
            viewAllButtonsDown.forEach(button => {
                button.classList.remove('active');
            });
            // Show the corresponding view all button
            const viewAllButton = document.getElementById(`viewall${index + 1}`);
            if (viewAllButton) {
                viewAllButton.classList.add('active');
            }

             // mobile view viewall btn 
            const viewAllButtonDown = document.getElementById(`viewalldown${index + 1}`);
            if (viewAllButtonDown) {
                viewAllButtonDown.classList.add('active');
            }

            var tabId = tab.getAttribute('data-tab');
            var tabContent = document.getElementById(tabId);

            // Hide all tab contents
            var allTabContents = document.querySelectorAll('.tab-content');
            allTabContents.forEach(function(content) {
                content.classList.remove('active');
            });

            // Show the clicked tab content
            tabContent.classList.add('active');

            blueTabs.forEach(function(tab) {
                tab.classList.remove('active');
            });

            // Remove 'active' class from all tabs
            blueTabs.forEach(function(tab) {
                tab.classList.remove('active');
            });

            // Add 'active' class to the clicked tab
            tab.classList.add('active');
        });
    });
});
