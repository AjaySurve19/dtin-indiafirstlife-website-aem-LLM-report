import { branchapi } from "./api"
import { filterCard } from "./render";
import { branchLocatorAnalyticsDropdown, branchLocatorAnalytics } from "./analytics";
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
// export function initSlick() {
//   if ($(window).width() <= 767) {
//     $('.branchlocator-card').slick({
//       slidesToShow: 1.1,
//       slidesToScroll: 1,
//       autoplay: true,
//       dots: true,
//       autoplaySpeed: 50000,
//       // Your other settings
//     });
//   } else {
//     // Destroy the Slick instance if it exists and the window width is larger
//     if ($('.slider').hasClass('slick-initialized')) {
//       $('.slider').slick('unslick');
//     }
//   }
// }

/**API Call to fetch branch data from api */
document.addEventListener("DOMContentLoaded", function () {
  branchapi();

  let selectedValues = {}; // Initialize an empty object to store values
  $(document).on('click', '.bl-dropdown .dropdown_container ul li', function () {

    if ($(this).parent().attr('id') === 'states') {
      selectedValues.state = $(this).data('value');
    }
    if ($(this).parent().attr('id') === 'Cities') {
      selectedValues.city = $(this).data('value');
    }
    appendStateAndCity(selectedValues);
  });

})

/**City Dropdown click */
function selectedCity() {
  let state = document.querySelector(".input-dropdown .dropdown_container .dropdown_wrap #states").previousElementSibling.innerText;
  let city = document.querySelector(".input-dropdown .dropdown_container .dropdown_wrap #Cities").previousElementSibling.innerText;
  filterCard(state, city);
}

/**State Dropdown click */
export function dropdownclick(event, citiesByState) {
  // if(event.target.hasAttribute("data-value")){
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
      li.setAttribute("data-value", city);
      citiesDropdown.appendChild(li);
    });
    branchLocatorAnalyticsDropdown(event.currentTarget);
  }
  citiesDropdown.addEventListener("click", function (ele) {
    selectedCity();
    branchLocatorAnalyticsDropdown(ele.currentTarget);
    branchLocatorAnalytics(ele);
  });
  filterCard(selectedState, '');
}

// }


// js function for slick dots 
function setBoundries(slick, state) {
  if (state === 'default') {
    slick.find('ul.slick-dots li').eq(3).addClass('n-small-1');
  }
}

// Slick Selector.
var slickSlider = $('.branchlocator-card');
var maxDots = 3;
var transformXIntervalNext = -18;
var transformXIntervalPrev = 18;

slickSlider.on('init', function (event, slick) {
  $(this).find('ul.slick-dots').wrap("<div class='slick-dots-container'></div>");
  $(this).find('ul.slick-dots li').each(function (index) {
    $(this).addClass('dot-index-' + index);
  });
  $(this).find('ul.slick-dots').css('transform', 'translateX(0)');
  setBoundries($(this), 'default');
});

var transformCount = 0;
slickSlider.on('beforeChange', function (event, slick, currentSlide, nextSlide) {
  var totalCount = $(this).find('.slick-dots li').length;
  if (totalCount > maxDots) {
    if (nextSlide > currentSlide) {
      if ($(this).find('ul.slick-dots li.dot-index-' + nextSlide).hasClass('n-small-1')) {
        if (!$(this).find('ul.slick-dots li:last-child').hasClass('n-small-1')) {
          transformCount = transformCount + transformXIntervalNext;
          $(this).find('ul.slick-dots li.dot-index-' + nextSlide).removeClass('n-small-1');
          var nextSlidePlusOne = nextSlide + 1;
          $(this).find('ul.slick-dots li.dot-index-' + nextSlidePlusOne).addClass('n-small-1');
          $(this).find('ul.slick-dots').css('transform', 'translateX(' + transformCount + 'px)');
          var pPointer = nextSlide - 3;
          var pPointerMinusOne = pPointer - 1;
          $(this).find('ul.slick-dots li').eq(pPointerMinusOne).removeClass('p-small-1');
          $(this).find('ul.slick-dots li').eq(pPointer).addClass('p-small-1');
        }
      }
    }
    else {
      if ($(this).find('ul.slick-dots li.dot-index-' + nextSlide).hasClass('p-small-1')) {
        if (!$(this).find('ul.slick-dots li:first-child').hasClass('p-small-1')) {
          transformCount = transformCount + transformXIntervalPrev;
          $(this).find('ul.slick-dots li.dot-index-' + nextSlide).removeClass('p-small-1');
          var nextSlidePlusOne = nextSlide - 1;
          $(this).find('ul.slick-dots li.dot-index-' + nextSlidePlusOne).addClass('p-small-1');
          $(this).find('ul.slick-dots').css('transform', 'translateX(' + transformCount + 'px)');
          var nPointer = currentSlide + 3;
          var nPointerMinusOne = nPointer - 1;
          $(this).find('ul.slick-dots li').eq(nPointer).removeClass('n-small-1');
          $(this).find('ul.slick-dots li').eq(nPointerMinusOne).addClass('n-small-1');
        }
      }
    }
  }
});

export function initSlick() {
  if ($(window).width() <= 767) {
    $('.branchlocator-card').slick({
      slidesToShow: 1.15,
      slidesToScroll: 1,
      autoplay: false,
      dots: true,
      focusOnSelect: true,
      infinite: false
      // Your other settings
    });
  } else {
    // Destroy the Slick instance if it exists and the window width is larger
    if ($('.slider').hasClass('slick-initialized')) {
      $('.slider').slick('unslick');
    }
  }
}

function appendStateAndCity(selectedValues) {
  let stateVal = (selectedValues.state !== "" && selectedValues.state !== undefined) ? selectedValues.state.toLowerCase() : "";
  let cityVal = (selectedValues.city !== "" && selectedValues.city !== undefined) ? selectedValues.city.toLowerCase() : "";

  stateVal = stateVal.replace(' ', '-');
  cityVal = cityVal.replace(' ', '-');

  // Get the current URL
  const url = new URL(location.href);

  // Initialize an empty array to store data values
  let dataValuesArray = [];

  // Iterate over each li element in #states and #Cities and store their data-value attributes in the array
  $('#states li, #Cities li').each(function () {
    dataValuesArray.push($(this).data('value').toLowerCase().replace(' ', '-'));
  });

  // console.log(dataValuesArray);

  // Check if the pathname ends with .html
  if (url.pathname.endsWith(".html")) {
    // Remove the .html extension
    const newPathname = url.pathname.replace('.html', ''); // Removes the .html extension

    // Remove existing state and city from the pathname
    var pathParts = newPathname.split('/');
    pathParts = removeMatchingValues(dataValuesArray, pathParts);
    // console.log(pathParts);
    const filteredParts = pathParts.filter(part => part !== stateVal && part !== cityVal);

    // Construct the new URL by appending state and city
    let newUrl = filteredParts.join('/') + "/" + stateVal;

    // Add the city only if stateVal is not empty
    if (cityVal !== "") {
      newUrl += "/" + cityVal;
    }

    newUrl += ".html"; // Add back .html

    // Update the URL
    url.pathname = newUrl;

    // Update the browser history
    history.pushState({}, "", url.href);
  } else {
    // Remove the .html extension
    const newPathname = url.pathname.replace('.html', ''); // Removes the .html extension

    // Remove existing state and city from the pathname
    var pathParts = newPathname.split('/');
    pathParts = removeMatchingValues(dataValuesArray, pathParts);
    // console.log(pathParts);
    const filteredParts = pathParts.filter(part => part !== stateVal && part !== cityVal);

    // Construct the new URL by appending state and city
    let newUrl = filteredParts.join('/') + "/" + stateVal;

    // Add the city only if stateVal is not empty
    if (cityVal !== "") {
      newUrl += "/" + cityVal;
    }

    // newUrl += ".html"; // Add back .html

    // Update the URL
    url.pathname = newUrl;

    // Update the browser history
    history.pushState({}, "", url.href);
  }
}

function removeMatchingValues(arr1, arr2) {
  // Filter out elements from arr2 that are not present in arr1
  const filteredArr2 = arr2.filter(element => !arr1.includes(element));
  return filteredArr2;
}

