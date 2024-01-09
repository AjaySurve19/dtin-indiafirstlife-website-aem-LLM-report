import { branchapi } from "./api"
import { filterCard } from "./render";
/**Overflow to the cards Section */
export function toggleOverflow() {
  //---1 for scroll on desktop
  var cardContainer = document.querySelector('.branch-locator .branchlocator-card');
  var cards = document.querySelectorAll('.branch-locator .branchlocator-card .card');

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

// Slick for cards data
export function initSlick() {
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

/**API Call to fetch branch data from api */
document.addEventListener("DOMContentLoaded", function () {
  branchapi();
})

/**City Dropdown click */
function selectedCity() {
  let state = document.querySelector(".input-dropdown .dropdown_container .dropdown_wrap #states").previousElementSibling.innerText;
  let city = document.querySelector(".input-dropdown .dropdown_container .dropdown_wrap #Cities").previousElementSibling.innerText;
  filterCard(state, city);
}

/**State Dropdown click */
export function dropdownclick(event, citiesByState) {
  const citiesDropdown = document.querySelector(".input-dropdown .dropdown_container .dropdown_wrap #Cities");

  const selectedState = event.target.getAttribute("data-value").toLowerCase();
  citiesDropdown.innerHTML = ""; // Reset cities dropdown
  const selectedText = document.querySelector(".branch-locator .bldropdown-title .bl-dropdown .input-dropdown > .dropdown_container:nth-child(2) .selectedText");
  selectedText.textContent = "All Cities"; // Reset placeholder text

  if (selectedState !== "select") {
    const cities = citiesByState[selectedState];
    cities.forEach(city => {
      const li = document.createElement("li");
      li.value = city;
      li.textContent = city;
      citiesDropdown.appendChild(li);
    });
  }
  citiesDropdown.addEventListener("click", selectedCity);
  filterCard(selectedState, '');

}


