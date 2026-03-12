import { branchapi, callTokenizationApiIFLI } from "./api";
import { filterCard } from "./render";
import { branchLocatorAnalyticsDropdown, branchLocatorAnalytics } from "./analytics";
import { isFormValid } from "../../../navigationifl/header/js/validation";
import { extractValuesFromUrl } from "./render";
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


/**API Call to fetch branch data from api */
document.addEventListener("DOMContentLoaded", function () {
  branchapi();

  let selectedValues = {}; // Initialize an empty object to store values

  // Event listener for dropdown item click
  $(document).on('click', '.bl-dropdown .dropdown_container ul li', function () {
    // Check if the clicked dropdown is for states
    if ($(this).parent().attr('id') === 'states') {
      selectedValues.state = $(this).data('value'); // Store the selected state value
    }
    // Check if the clicked dropdown is for cities
    if ($(this).parent().attr('id') === 'Cities') {
      selectedValues.city = $(this).data('value'); // Store the selected city value
    }

    let stateVal = (selectedValues.state !== "" && selectedValues.state !== undefined) ? selectedValues.state.toLowerCase() : "";
    let cityVal = (selectedValues.city !== "" && selectedValues.city !== undefined) ? selectedValues.city.toLowerCase() : "";

    // Function to retrieve the current URL
    function getCurrentURL() {
      return new URL(location.href).href;
    }

    // Check if the URL is already stored in local storage
    if (!localStorage.getItem('currentURL')) {
      // Store the URL in local storage
      localStorage.setItem('currentURL', getCurrentURL());
    }

    // Get the current URL from local storage
    const storedURL = localStorage.getItem('currentURL');

    // Create a URL object from the stored URL
    const url = new URL(storedURL);

    let localState = localStorage.getItem('stateVal');
 
    if(localState){
      var sanitizedLocalState = localState.replace(/[-\s]/g, '').toLowerCase();
    }
    if(stateVal){
      var sanitizedStateVal = stateVal.replace(/[-\s]/g, '').toLowerCase();
    }

    if (sanitizedLocalState != sanitizedStateVal) {
      cityVal = '';
    }

    appendStateAndCity(stateVal, cityVal, url);
  });
  smsbookSlotButtonClickEvent();
  var dropdownOptions = document.querySelectorAll(".branch-locator .dropdown-content");
    if (dropdownOptions.length > 0) {
      dropdownOptions.forEach(function (element) {
        var selectedText = element;
        element.addEventListener('click', function (event) {
          var selectedDropdown = event.target.textContent;
          selectedText.previousElementSibling.textContent = selectedDropdown;
          try {
            if (event.currentTarget.classList.contains("dropdown-content")) {
              if (event.currentTarget.querySelector(".active")) {
                event.currentTarget.querySelector(".active").classList.remove("active");
              }
              if (event.target.tagName == 'LI') {
                event.target.classList.add("active");
              }
              else {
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
          event.target.closest(".dropdown_container").classList.remove("rotate_img");
        });
      });
    }
})

function appendStateAndCity(stateVal, cityVal, url) {
  stateVal = stateVal.replace(' ', '-');
  cityVal = cityVal.replace(' ', '-');

  // Get the current pathname without the .html extension
  let newPathname = url.pathname.replace('.html', '');

  // Remove everything after "/branch-locator" (inclusive) if it's present
  const branchLocatorIndex = newPathname.indexOf('/branch-locator');
  if (branchLocatorIndex !== -1) {
    newPathname = newPathname.slice(0, branchLocatorIndex + '/branch-locator'.length);
  }

  // Add stateVal
  newPathname += `/${stateVal}`;

  // Add cityVal if not empty
  if (cityVal !== "") {
    newPathname += `/${cityVal}`;
  }

  // Check if the pathname ends with ".html"
  if (url.pathname.endsWith(".html")) {
    newPathname += ".html";
  }

  // Create a new URL object with the updated pathname
  const newUrl = new URL(url.origin + newPathname);

  // Update the browser history
  history.pushState({}, "", newUrl.href);
  localStorage.setItem('stateVal', stateVal);
}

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
  if (selectedText) {
    selectedText.textContent = document.querySelector('.citiebl').value; // Reset placeholder text
  }

  if (selectedState !== "select") {
    const cities = citiesByState[selectedState];
    const uniqueCities = [...new Set(cities)]; // Get unique cities
    uniqueCities.forEach(city => {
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

  // Filter out duplicates
  const allCityElements = citiesDropdown.querySelectorAll("li");
  const cityNames = new Set();
  allCityElements.forEach(li => {
    const cityName = li.textContent.trim();
    if (cityNames.has(cityName)) {
      li.style.display = "none"; // Hide duplicate city names
    } else {
      cityNames.add(cityName);
    }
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
// sms popup after click the sms image inside the bl cards 
export function initializeSMSPopup() {
  var smsicons = document.querySelectorAll('.branch-locator .branchlocatorcard-map .branchlocator-card .card .inside-card .phone-btn .sms-img');
  var smspopupop = document.querySelector('.branch-locator .bl-sms-popup');

  smsicons.forEach(function (smsicon) {
    smsicon.addEventListener('click', function () {
      smspopupop.style.display = "block";
      smspopupop.style.display = "flex";
      document.body.style.overflow = "hidden";
    });
  });

  var crossiconclosepopup = document.querySelector('.branch-locator .bl-sms-popup .bl-sms .desktop-close-wrapper .smsdesk-close-btn');
  crossiconclosepopup.addEventListener('click', function () {
    smspopupop.style.display = "none";
    document.body.style.overflow = "unset";
    smsresetForm();
  });
  document.querySelector('.branch-locator .bl-sms-popup .bl-sms .mob-close-wrapper').addEventListener('click', function () {
    smspopupop.style.display = "none";
    document.body.style.overflow = "unset";
    smsresetForm();
  });
  window.addEventListener('click', function (event) {
    if (event.target === smspopupop) {
      smspopupop.style.display = "none";
      document.body.style.overflow = "unset";
      smsresetForm();
    }
  });
}



// cross icon show after putting the value in the input filed
export function smscrossIconFunctionalityEvents() {
  var crossIcons = $('.sms-formsection .smsname-wrapper .right-icon-place');
  var inputFields = $('.sms-formsection .smsname-wrapper input');
  crossIcons.on('click', function (event) {
    var inputWrapper = $(event.target).closest('.smsname-wrapper');
    inputWrapper.find('input').val('');
    inputWrapper.find('input').removeClass('error-active');
    inputWrapper.find('.error-txt').text('');
    $(this).hide();
  });

  inputFields.on('input', function (event) {
    var crossIcon = $(event.target).closest('.smsname-wrapper').find('.right-icon-place');
    if (crossIcon.length) {
      if ($(event.target).val().trim() !== '') {
        crossIcon.show();
      } else {
        crossIcon.hide();
      }
    }
  });
}

// gender select function 
export function smsgenderSelectionEvent() {
  const genderDivs = document.querySelectorAll('.smsgender div');
  genderDivs.forEach(div => {
    div.addEventListener('click', function () {
      // Remove the 'selected' class from all elements
      genderDivs.forEach(div => {
        div.classList.remove('selected');
      });

      // Add the 'selected' class to the clicked element's parent div
      this.classList.add('selected');

      // Retrieve the selected gender
      const selectedGender = this.textContent.trim().toLowerCase();
      console.log('Selected gender:', selectedGender);
      // Add your logic here, like updating a form field or performing other actions
    });
  });
}

// reset sms popup form
export function smsresetForm() {
  const myform = document.querySelector('.branch-locator .bl-sms-popup .sms-formsection');
  const firstGenderOption = document.querySelector('.sms-formsection .gender-smsopt .smsgender div:first-child');
  const selectedGenderOption = document.querySelector('.sms-formsection .gender-smsopt .selected');
  if (myform != null) {
    // Reset the input fields
    myform.querySelectorAll('input').forEach(input => input.value = '');

    // Reset gender selection
    if (selectedGenderOption != null) {
      if (selectedGenderOption) {
        selectedGenderOption.classList.remove('selected');
      }
      firstGenderOption.classList.add('selected');
    }

    // Reset cross icons
    myform.querySelectorAll('.right-icon-place').forEach(icon => {
      icon.style.display = 'none';
    });
  }

}

// for validation after click the book btn show the error 
export function smsbookSlotButtonClickEvent() {
  const smsbookSlotBtn = document.querySelector('.sms-btn');

  if (smsbookSlotBtn) {
    smsbookSlotBtn.addEventListener('click', function (e) {
      e.preventDefault();
      var form = $(event.target).closest('.sms-formsection');
      var formValidation = isFormValid(form);
      if (formValidation) {
        if (document.querySelector('.iflloader-section') != '' && document.querySelector('.iflloader-section') != null) {
          document.querySelector('.iflloader-section').style.display = "block";

        }
        var namevalue = document.querySelector(".bl-sms-popup #nameinput").value;
        var nameParts = namevalue.split(' ');
        var userrequest = {
          "firstName": nameParts[0],
          "lastName": nameParts[1],
          "mobilevalue": document.querySelector(".bl-sms-popup #mobileinput").value,
          "gendervalue": document.querySelector('.bl-sms-popup .gender-smsopt .smsgender .selected p').textContent
        }

        callTokenizationApiIFLI(userrequest);

      }

    });
  }
}





