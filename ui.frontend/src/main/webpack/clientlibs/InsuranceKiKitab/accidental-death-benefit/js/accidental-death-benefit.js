document.addEventListener("DOMContentLoaded", function () {
  let videoPlayer = document.getElementById("videoPlayer");
  let muteButton = document.getElementById("muteButton");
  let prevButton = document.getElementById("prevButton");
  let nextButton = document.getElementById("nextButton");
  let accidlImg = document.querySelector(".accidl-img");

  if (videoPlayer) videoPlayer.pause();

  muteButton.addEventListener("click", toggleMute);
  prevButton.addEventListener("click", playPrevious);
  nextButton.addEventListener("click", playNext);

  // Toggle play/pause when clicking on the video
  videoPlayer.addEventListener("click", togglePlay);

  // Add event listeners for play/pause to toggle play-btn class
  videoPlayer.addEventListener("play", function() {
    if (accidlImg) {
      accidlImg.classList.remove("play-btn");
    }
  });

  videoPlayer.addEventListener("pause", function() {
    if (accidlImg) {
      accidlImg.classList.add("play-btn");
    }
  });

  // Initialize play-btn class based on video state
  if (accidlImg && videoPlayer.paused) {
    accidlImg.classList.add("play-btn");
  }

  function toggleMute() {
    videoPlayer.muted = !videoPlayer.muted;
    if (videoPlayer.muted) {
      muteButton.querySelector("img").src =
        "/content/dam/ifliwebsite/insurance-ki-kitab/accidental_death_benefit/volume-unmute-outline-rounded.svg";
      muteButton.querySelector(".controls-text").textContent = muteButton.querySelector(".controls-text").dataset.unmuteText;
    } else {
      muteButton.querySelector("img").src =
        "/content/dam/ifliwebsite/insurance-ki-kitab/accidental_death_benefit/volume-up-outline-rounded.svg";
      muteButton.querySelector(".controls-text").textContent = muteButton.querySelector(".controls-text").dataset.muteText;
    }
  }

  function playPrevious() {
    videoPlayer.src = "previous_video_url.mp4";
    videoPlayer.play();
  }

  function playNext() {
    videoPlayer.src = "next_video_url.mp4";
    videoPlayer.play();
  }

  function togglePlay() {
    if (videoPlayer.paused) {
      videoPlayer.play();
    } else {
      videoPlayer.pause();
    }
  }
  // Related Topics Show More/Less functionality
  function initRelatedTopics() {
    const relatedTopicsContainer = document.querySelector('.swiper-container-related-topics > .cmp-container');
    const viewMoreBtn = document.querySelector('.teaser.view-more-btn');
    
    if (!relatedTopicsContainer || !viewMoreBtn) {
      return;
    }
    
    const allCards = relatedTopicsContainer.querySelectorAll('.teaser.related-topics-cards');
    
    // Function to get initial visible count based on screen size
    function getInitialVisibleCount() {
      return window.innerWidth <= 767 ? 4 : 5; // 4 cards on mobile, 5 on desktop
    }
    
    // Function to show/hide cards based on count
    function toggleCards(showAll = false) {
      const initialVisibleCount = getInitialVisibleCount();
      
      allCards.forEach((card, index) => {
        if (showAll || index < initialVisibleCount) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
      
      // Update button text and functionality
      const actionLink = viewMoreBtn.querySelector('.cmp-teaser__action-link');
      const buttonImg = viewMoreBtn.querySelector('img');
      
      if (showAll) {
        actionLink.textContent = 'View Less';
        actionLink.dataset.expanded = 'true';
        // Rotate image 180 degrees for "View Less" state
        if (buttonImg) {
          buttonImg.style.transform = 'rotate(180deg)';
        }
      } else {
        actionLink.textContent = 'View All';
        actionLink.dataset.expanded = 'false';
        // Reset image rotation for "View More" state
        if (buttonImg) {
          buttonImg.style.transform = 'rotate(0deg)';
        }
      }
    }
    
    // Add initialization class to container to enable CSS-based hiding
    relatedTopicsContainer.classList.add('js-initialized');
    
    // Initialize - show cards based on screen size
    toggleCards(false);
    
    // Add click event listener to view more button
    viewMoreBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const actionLink = this.querySelector('.cmp-teaser__action-link');
      const isExpanded = actionLink.dataset.expanded === 'true';
      
      // Toggle between show all and show less
      toggleCards(!isExpanded);
    });
    
    // Handle window resize to adjust card count if needed
    window.addEventListener('resize', function() {
      const actionLink = viewMoreBtn.querySelector('.cmp-teaser__action-link');
      const isExpanded = actionLink.dataset.expanded === 'true';
      
      // Only re-initialize if not expanded
      if (!isExpanded) {
        toggleCards(false);
      }
    });
  }
  
  // Initialize related topics functionality
  initRelatedTopics();

  clampText();

  function clampText() {
    const textBlocks = document.querySelectorAll(".accidental-texts .cmp-text");

    if (!textBlocks.length) return;

    textBlocks.forEach((block) => {

      // Ignore empty blocks
      if (!block.textContent.trim()) return;

      // ----- Step 1: Get line height from first paragraph -----
      const firstPara = block.querySelector("p");
      if (!firstPara) return;

      const style = window.getComputedStyle(firstPara);
      const lineHeight = parseFloat(style.lineHeight);
      const maxHeight = lineHeight * 4;

      // ----- Step 2: Check total content height -----
      if (block.scrollHeight <= maxHeight) return;

      // ----- Step 3: Clamp whole block -----
      block.classList.add("clamped-text");

      // ----- Step 4: Create Read More button -----
      const btn = document.createElement("a");
      btn.className = "read-more-btn";
      btn.textContent = "Read More";

      block.insertAdjacentElement("afterend", btn);

      // ----- Step 5: Toggle -----
      btn.addEventListener("click", () => {
        const isClamped = block.classList.contains("clamped-text");

        block.classList.toggle("clamped-text", !isClamped);
        btn.textContent = isClamped ? "Read Less" : "Read More";
      });
    });
  }
});


document.addEventListener("DOMContentLoaded", function () {
    var tabs = document.querySelectorAll(".popular-search .frequently-searched-main .cmp-container .fs-main .button");

    function toggleButtonsDisplay(display) {
        var buttons = document.querySelector(".popular-search .frequently-searched-main .cmp-container .fs-view-all-button button");
        if (buttons) {
            buttons.style.display = display;
        }
    }

    var visibleTabs = 10;
    // Check if there are more than 14 tabs and set the initial display
    if(document.querySelector(".popular-search .frequently-searched-main .insurance-ki-kitab-related-tab")!=null){
        toggleButtonsDisplay(tabs.length > 6 ? 'block' : 'none');
        visibleTabs=6;
    }else{
        toggleButtonsDisplay(tabs.length > 10 ? 'block' : 'none');
    }

    // Set the initial number of visible tabs
 

    // Function to toggle visibility of tabs
    function toggleTabs() {
        for (var i = 0; i < tabs.length; i++) {
            tabs[i].style.display = i < visibleTabs ? 'block' : 'none';
        }
    }

    // Show more button click event
    document.querySelector(".popular-search .frequently-searched-main .cmp-container .fs-view-all-button .cmp-button")?.addEventListener('click', function (event) {
        var buttons = document.querySelector(".popular-search .frequently-searched-main .cmp-container .fs-view-all-button button");
        var defaultext = buttons.querySelector(".cmp-button__text") ? buttons.querySelector(".cmp-button__text").innerText : "View All";
        if(document.querySelector(".popular-search .frequently-searched-main .insurance-ki-kitab-related-tab")!=null){
        // Toggle between show more and show less
            if (visibleTabs === 6) {
                visibleTabs = tabs.length;
                var textbtn=buttons.hasAttribute("aria-label") ? buttons.getAttribute("aria-label") : "View Less";
                buttons.innerHTML =
                    '<button type="button" id="button-d3863e461e" class="cmp-button" aria-label="' + defaultext + '">' +
                    '<span class="cmp-button-less">' +textbtn+ '</span>' +
                    '</button>';
            } else {
                visibleTabs = 6;
                
                buttons.innerHTML =
                    '<button type="button" id="button-d3863e461e" class="cmp-button" aria-label="' + defaultext + '">' +
                    '<span class="cmp-button__text">' + buttons.querySelector(".cmp-button").getAttribute("aria-label") + '</span>' +
                    '</button>';
            }
     }else{
        if (visibleTabs === 10) {
            visibleTabs = tabs.length;
            var textbtn=buttons.hasAttribute("aria-label") ? buttons.getAttribute("aria-label") : "View Less";
            buttons.innerHTML =
                '<button type="button" id="button-d3863e461e" class="cmp-button" aria-label="' + defaultext + '">' +
                '<span class="cmp-button-less">' +textbtn+ '</span>' +
                '</button>';
        } else {
            visibleTabs = 10;
            
            buttons.innerHTML =
                '<button type="button" id="button-d3863e461e" class="cmp-button" aria-label="' + defaultext + '">' +
                '<span class="cmp-button__text">' + buttons.querySelector(".cmp-button").getAttribute("aria-label") + '</span>' +
                '</button>';
        }
     }
        // Toggle visibility of tabs
        toggleTabs();


    });

    // Initially show/hide tabs based on the count
    toggleTabs();
});



