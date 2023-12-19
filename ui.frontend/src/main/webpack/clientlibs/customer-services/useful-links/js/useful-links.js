window.onload = function () {
  if (window.innerWidth < 767) {
    var tabs = document.querySelectorAll(
      ".banner-customer-serv .cmp-container .got-a-quote-container .cmp-container .got-a-quote-comp-teaser"
    );
    var buttons = document.querySelector(
      ".banner-customer-serv .cmp-container .viewall-btn-teas"
    );

    // Check if there are more than 4 tabs and set the initial display
    if (tabs.length > 4) {
      buttons.style.display = "block";
    } else {
      buttons.style.display = "none";
    }

    // Set the initial number of visible tabs
    var visibleTabs = 4;

    // Function to toggle visibility of tabs
    function toggleTabs() {
      for (var i = 0; i < tabs.length; i++) {
        tabs[i].style.display = i < visibleTabs ? "block" : "none";
      }
    }

    // Show more button click event
    buttons.addEventListener("click", function (event) {
      // Toggle between show more and show less
      if (visibleTabs === 4) {
        visibleTabs = tabs.length;
        buttons.innerHTML =
          '<div class="teaser viewall-btn-teas rotate-img">' +
          '<div id="teaser-81d7e7afb7" class="cmp-teaser" data-cmp-data-layer="{&quot;teaser-81d7e7afb7&quot;:{&quot;@type&quot;:&quot;ifliwebsite/components/teaser&quot;,&quot;repo:modifyDate&quot;:&quot;2023-12-19T06:36:18Z&quot;,&quot;dc:title&quot;:&quot;View All&quot;}}">' +
          '<div class="cmp-teaser__content">' +
          '<h2 class="cmp-teaser__title rotd">View less</h2></div>' +
          '<div class="cmp-teaser__image">' +
          '<div class="cmp-image">' +
          '<img class="cmp-image__image" src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" title="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg">' +
          "</div>" +
          "</div></div></div>";
      } else {
        visibleTabs = 4;
        buttons.innerHTML =
          '<div class="teaser viewall-btn-teas">' +
          '<div id="teaser-81d7e7afb7" class="cmp-teaser" data-cmp-data-layer="{&quot;teaser-81d7e7afb7&quot;:{&quot;@type&quot;:&quot;ifliwebsite/components/teaser&quot;,&quot;repo:modifyDate&quot;:&quot;2023-12-19T06:36:18Z&quot;,&quot;dc:title&quot;:&quot;View All&quot;}}">' +
          '<div class="cmp-teaser__content">' +
          '<h2 class="cmp-teaser__title">View All</h2></div>' +
          '<div class="cmp-teaser__image">' +
          '<div class="cmp-image">' +
          '<img class="cmp-image__image" src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" title="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg">' +
          "</div>" +
          "</div></div></div>";
      }

      // Toggle visibility of tabs
      toggleTabs();

      /* Analytics Integration Start */
      try {
        var ctaText = event.target.textContent.trim();
        var ctaTitle = document
          .querySelector(".frequently-searched-main .cmp-teaser__pretitle")
          .textContent.trim();
        ctaInteraction(ctaText, ctaTitle, "frequently searched topics", " ");
      } catch (err) {
        console.error("Analytics Failed" + err.message);
      }
      /* Analytics Integration End */
    });

    // Initially show/hide tabs based on the count
    toggleTabs();
  }

  // Check screen width and initialize tabs accordingly
  function checkScreenWidth() {
    var screenWidth = window.innerWidth;
    if (screenWidth < 767) {
      initTabs();
    }
  }

  // Call the function on window load and resize
  window.onload = checkScreenWidth;
  window.addEventListener("resize", checkScreenWidth);
};
