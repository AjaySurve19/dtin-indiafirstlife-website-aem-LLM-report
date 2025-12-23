import { isFormValid } from "../../../navigationifl/header/js/validation";
import { newsletterSubClick } from "../js/analytics";
var subscribebtn=document.querySelector('.subscribe-btn')
$(".subscribe-btn").click(function (event) {
    var form = $(this).parent();

    var formvaldation = isFormValid(form);
    if (formvaldation) {
        newsletterSubClick(event);
     var getspan=  document.querySelector('.newsletter-head  .validatespan');
     getspan.innerHTML="Subscribed"
       



    }
    else{
        var getspan=  document.querySelector('.newsletter-head .validatespan');
        getspan.innerHTML="";
    }
   

});
document.addEventListener('keydown', function () {
    var getSpan = document.querySelector('.newsletter-head .validatespan');
    if (getSpan) {
        getSpan.innerHTML = "";
    }
});
// Click on cross icon to remove content
var rightIconPlace = document.querySelector('.right-icon-place');

const searchInput = document.querySelector('.emailid-input');
const imgElement = document.querySelector('.right-icon-place');

rightIconPlace.addEventListener('click', function() {
    // Hide the cross icon
    if(document.querySelector('.right-icon-place')!='')
    
    {  
          rightIconPlace.style.display = 'none';
        
    }

    // Clear the content of the span element
    var getSpan = document.querySelector('.newsletter-head .validatespan');
    if (getSpan) {
        getSpan.innerHTML = '';
    }

    // Clear the content of the email input field
    var emailInput = document.querySelector('.emailid-input');
    if (emailInput) {
        emailInput.value = '';
    }
});


// Check if the email input exists
if (searchInput) {
    // Add an input event listener to the email input
    searchInput.addEventListener("input", function (event) {
        // Check if the input has a value
        if (searchInput.value.trim() !== '') {
            imgElement.style.display = 'block'; // Display the cross image
        } else {
            imgElement.style.display = 'none'; // Hide the cross image if no input
        }
    });
}



//blogs rewamp js
document.addEventListener("DOMContentLoaded", function () {
  const source = document.querySelector(".newsletter-right-section");
  const target = document.querySelector(".slider-container .cmp-container");

  if (!source || !target) return;

  // Create base structure
  const wrapper = document.createElement("div");
  wrapper.className = "text drop-down-slider";

  const cmpText = document.createElement("div");
  cmpText.className = "cmp-text";

  const ul = document.createElement("ul");

  let currentLi = null;

  // Read h2 and h3 in document order
  const elements = source.querySelectorAll("h2, h3");

  elements.forEach((el) => {
    if (el.tagName === "H2") {
      // Start new LI on every H2
      currentLi = document.createElement("li");

      // First li active
      if (!ul.children.length) {
        currentLi.classList.add("active");
      }

      const h2 = document.createElement("h2");
      h2.textContent = el.textContent;

      currentLi.appendChild(h2);
      ul.appendChild(currentLi);
    }

    if (el.tagName === "H3" && currentLi) {
      const p = document.createElement("p");
      p.textContent = el.textContent;
      currentLi.appendChild(p);
    }
  });

  cmpText.appendChild(ul);
  wrapper.appendChild(cmpText);
  target.appendChild(wrapper);
});

document.addEventListener("DOMContentLoaded", function () {
  const sliderContainer = document.querySelector(".slider-container .cmp-container");
  const sliderItems = document.querySelectorAll(
    ".text.drop-down-slider li h2"
  );
  const sourceHeadings = document.querySelectorAll(
    ".newsletter-right-section h2"
  );

  if (!sliderContainer || !sliderItems.length || !sourceHeadings.length) return;

  // Map source H2 text -> slider LI
  const map = new Map();

  sliderItems.forEach((sliderH2) => {
    const li = sliderH2.closest("li");
    map.set(sliderH2.textContent.trim(), li);
  });

  // Get slider offset dynamically on each scroll
  function getSliderOffset() {
    return sliderContainer.getBoundingClientRect().top + window.scrollY;
  }

  function updateActiveSlider() {
    const sliderTopOffset = getSliderOffset();
    const viewportTop = window.scrollY;
    const threshold = 150; // Adjust this value based on your header/offset needs
    
    let currentActiveLi = null;
    let closestDistance = Infinity;

    sourceHeadings.forEach((heading) => {
      const headingTop = heading.getBoundingClientRect().top + window.scrollY;
      const distance = Math.abs(headingTop - (viewportTop + threshold));

      // Find the heading closest to the viewport top
      if (headingTop <= viewportTop + threshold && distance < closestDistance) {
        closestDistance = distance;
        const text = heading.textContent.trim();
        currentActiveLi = map.get(text);
      }
    });

    // Fallback to first item if no match
    if (!currentActiveLi && sliderItems.length > 0) {
      currentActiveLi = sliderItems[0].closest("li");
    }

    if (currentActiveLi) {
      document
        .querySelectorAll(".text.drop-down-slider li.active")
        .forEach((li) => li.classList.remove("active"));

      currentActiveLi.classList.add("active");
    }
  }

  // Run on scroll
  window.addEventListener("scroll", updateActiveSlider);
  
  // Run once on load
  updateActiveSlider();

  // Optional: Click to scroll to section
  sliderItems.forEach((sliderH2) => {
    sliderH2.addEventListener("click", function() {
      const text = this.textContent.trim();
      sourceHeadings.forEach((heading) => {
        if (heading.textContent.trim() === text) {
          heading.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  });
});


