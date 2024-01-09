import { branchapi } from "./api"
import { initMap } from "./map-init";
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
/**Filter cards on basis of state and city */
function filterCard(state, city) {
  const selectedState = state.toLowerCase();
  const selectedCity = city.toLowerCase();
  const card = document.querySelectorAll(".branchlocatorcard-map .branchlocator-card .card");
  const map = {
    "data": {
      "branchLocatorList": {
        "items": []
      }
    }
  }
  card.forEach(c => {
    const stateUL = c.getAttribute("data-stateUL").toLowerCase();
    const cityUL = c.getAttribute("data-cityUL").toLowerCase();
   
    if ((selectedCity === cityUL && selectedState == stateUL) || (selectedState === stateUL && selectedCity == '')) {
      if ((selectedCity === cityUL && selectedState == stateUL) || (selectedState === stateUL && selectedCity == '')) {
        map.data.branchLocatorList.items.push({
          "state": c.getAttribute('data-stateUL'),
          "city": c.getAttribute('data-cityUL'),
          "lat": c.querySelector(".btn").getAttribute("data-lat"),
          "lng": c.querySelector(".btn").getAttribute("data-long")
        });
        c.style.display = "block"; // Show the matching card
      } else {
        c.style.display = "none"; // Hide non-matching city card
      }
    } else if (selectedState.includes("select") || selectedState == '') { 
      map.data.branchLocatorList.items.push({
        "state": c.getAttribute('data-stateUL'),
        "city": c.getAttribute('data-cityUL'),
        "lat": c.querySelector(".btn").getAttribute("data-lat"),
        "lng": c.querySelector(".btn").getAttribute("data-long")
      });
      c.style.display = "block";
    } else {
      c.style.display = "none"; // Hide non-matching state card
    }
  });

  initMap(map)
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


