
//---1 for scroll on desktop
var cardContainer = document.querySelector('.branch-locator .branchlocator-card');
var cards = document.querySelectorAll('.branch-locator .branchlocator-card .card');

function toggleOverflow() {
  if (window.innerWidth <= 768) {
    cardContainer.style.overflowY = 'unset';
  } else {
    if (cards.length > 3) {
      cardContainer.style.overflowY = 'scroll';
    } else {
      cardContainer.style.overflowY = 'unset';
    }
  }
}

// Initial check and whenever the window is resized
toggleOverflow(); // Check initially
window.addEventListener('resize', toggleOverflow); // Check on window resize


//--2 for mobile slick branch locator
$(document).ready(function () {
  function initSlick() {
    if ($(window).width() <= 767) {
      $('.branchlocator-card').slick({
        slidesToShow: 1.1,
        slidesToScroll: 1,
        autoplay: true,
        dots: true,
        autoplaySpeed: 50000,
        // Your other settings
      });
    } else {
      // Destroy the Slick instance if it exists and the window width is larger
      if ($('.slider').hasClass('slick-initialized')) {
        $('.slider').slick('unslick');
      }
    }
  }

  // Initialize on page load
  initSlick();

  // Re-init on window resize
  $(window).on('resize', function () {
    initSlick();
  });
});

//--3 click on on branch locator card chnage the background
var cardClick = document.querySelectorAll('.branch-locator .branchlocator-card .card');

cardClick.forEach(function (card) {
  card.addEventListener("click", function () {
    // Reset the background color of all cards
    cardClick.forEach(function (resetCard) {
      resetCard.style.backgroundColor = ""; // Reset to default or any other color
      resetCard.style.border = "";
    });

    // Change the background color of the clicked card
    card.style.backgroundColor = "#EDF4FD";
    card.style.border = "1px solid #19417A";
  });
});


//4 --- custom dropdown
// Drop down js

var dropdown = document.querySelectorAll(".dropdown_container");
if (dropdown.length > 0) {
  dropdown.forEach(function (element) {
    element.addEventListener("click", function (event) {
      closeDropdown();
      var selectContainer = event.target.querySelector(".dropdown-content");
      selectContainer =
        selectContainer != null
          ? selectContainer
          : event.target.nextElementSibling;
      if (
        selectContainer &&
        selectContainer.classList.contains("dropdown-content")
      ) {
        if (selectContainer.classList.contains("dsp-block")) {
          selectContainer.classList.add("dsp-none");
          selectContainer.classList.remove("dsp-block");
          event.target
            .closest(".dropdown_container")
            .classList.remove("rotate_img");
        } else {
          selectContainer.classList.add("dsp-block");
          selectContainer.classList.remove("dsp-none");
          event.target
            .closest(".dropdown_container")
            .classList.add("rotate_img");
        }
      }
    });
  });
}

var dropdownOptions = document.querySelectorAll(".dropdown-content");
if (dropdownOptions.length > 0) {
  dropdownOptions.forEach(function (element) {
    var selectedText = element;
    element.addEventListener("click", function (event) {
      var selectedDropdown = event.target.textContent;
      selectedText.previousElementSibling.textContent = selectedDropdown;
      try {
        if (event.currentTarget.classList.contains("dropdown-content")) {
          if (event.currentTarget.querySelector(".active")) {
            event.currentTarget
              .querySelector(".active")
              .classList.remove("active");
          }
          if (event.target.tagName == "LI") {
            event.target.classList.add("active");
          } else {
            event.target.parentElement.classList.add("active");
          }
        }
      } catch (error) {
        console.log(error);
      }

      if (event.target.tagName == "A") {
        event.target.parentNode.parentNode.classList.remove("dsp-block");
        event.target.parentNode.parentNode.classList.add("dsp-none");
      } else {
        event.target.parentNode.classList.remove("dsp-block");
        event.target.parentNode.classList.add("dsp-none");
      }
      event.target
        .closest(".dropdown_container")
        .classList.remove("rotate_img");
    });
  });
}

// Close dropdown when clicking outside of it
document.addEventListener("click", function (event) {
  if (!event.target.closest(".dropdown_container")) {
    closeDropdown();
  }
});

function closeDropdown() {
  document
    .querySelectorAll(".dropdown-content")
    .forEach(function (dropdownContent) {
      dropdownContent.classList.remove("dsp-block");
      dropdownContent.classList.add("dsp-none");
      dropdownContent
        .closest(".dropdown_container")
        .classList.remove("rotate_img");
    });
}