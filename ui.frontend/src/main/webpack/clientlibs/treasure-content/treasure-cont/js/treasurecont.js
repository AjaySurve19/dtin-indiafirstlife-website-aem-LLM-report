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
    var tabs = document.querySelectorAll('.blue-tab');
    tabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            var tabId = tab.getAttribute('data-tab');
            var tabContent = document.getElementById(tabId);

            // Hide all tab contents
            var allTabContents = document.querySelectorAll('.tab-content');
            allTabContents.forEach(function(content) {
                content.classList.remove('active');
            });

            // Show the clicked tab content
            tabContent.classList.add('active');

            // Remove 'active' class from all tabs
            tabs.forEach(function(tab) {
                tab.classList.remove('active');
            });

            // Add 'active' class to the clicked tab
            tab.classList.add('active');
        });
    });
});