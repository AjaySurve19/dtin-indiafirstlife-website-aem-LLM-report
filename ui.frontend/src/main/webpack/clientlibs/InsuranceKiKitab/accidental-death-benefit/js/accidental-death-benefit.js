document.addEventListener("DOMContentLoaded", function () {
  let videoPlayer = document.getElementById("videoPlayer");
  let muteButton = document.getElementById("muteButton");
  let prevButton = document.getElementById("prevButton");
  let nextButton = document.getElementById("nextButton");

  muteButton.addEventListener("click", toggleMute);
  prevButton.addEventListener("click", playPrevious);
  nextButton.addEventListener("click", playNext);

  // Toggle play/pause when clicking on the video
  videoPlayer.addEventListener("click", togglePlay);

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

  const para = document.querySelector(".accidental-texts .cmp-text p");
  if (!para) return;

  // ----- Step 1: Check line height -----
  const style = window.getComputedStyle(para);
  const lineHeight = parseFloat(style.lineHeight);
  const maxHeight = lineHeight * 4;

  // If content <= 4 lines → no read more
  if (para.scrollHeight <= maxHeight) return;

  // ----- Step 2: Add clamp class -----
  para.classList.add("clamped-text");

  // ----- Step 3: Create Read More button -----
  const btn = document.createElement("a");
  btn.className = "read-more-btn";
  btn.textContent = "Read More";

  // Insert after paragraph
  para.insertAdjacentElement("afterend", btn);

  // ----- Step 4: Toggle expand/collapse -----
  btn.addEventListener("click", function () {
      const isClamped = para.classList.contains("clamped-text");

      if (isClamped) {
          para.classList.remove("clamped-text");
          btn.textContent = "Read Less";
      } else {
          para.classList.add("clamped-text");
          btn.textContent = "Read More";
      }
  });
});
