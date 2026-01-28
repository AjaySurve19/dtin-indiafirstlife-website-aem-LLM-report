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

rightIconPlace?.addEventListener('click', function() {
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
    if(innerWidth > 768){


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
    } else {
    // Mobile view - add Table of Contents
    const source = document.querySelector(".newsletter-right-section");
    const target = document.querySelector(".slider-container .cmp-container");

    if (!source || !target) return;

    // Create base structure
    const wrapper = document.createElement("div");
    wrapper.className = "text drop-down-slider";

    const cmpText = document.createElement("div");
    cmpText.className = "cmp-text";

    // Create Table of Contents div
    const tableContent = document.createElement("div");
    tableContent.className = "table-content";
    
    const tocP = document.createElement("p");
    tocP.textContent = "Table of Contents";
    
    tableContent.appendChild(tocP);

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

    // Append table-content before ul
    cmpText.appendChild(tableContent);
    cmpText.appendChild(ul);
    wrapper.appendChild(cmpText);
    target.appendChild(wrapper);

    // Add click event to toggle ul visibility
    tableContent.addEventListener('click', function() {
        if (ul.style.display === 'none') {
        ul.style.display = 'block';
        } else {
        ul.style.display = 'none';
        }
    });

    // Add click event to h2 in mobile to scroll to corresponding h2 content
    const mobileH2Items = ul.querySelectorAll("li h2");
    mobileH2Items.forEach(h2Item => {
        h2Item.addEventListener('click', function(e) {
        e.stopPropagation();
        const text = this.textContent.trim();
        const sourceH2Elements = document.querySelectorAll(".newsletter-right-section h2");
        
        sourceH2Elements.forEach(element => {
            if (element.textContent.trim() === text) {
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - 400;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            
            // Close the dropdown after clicking
            ul.style.display = 'none';
            }
        });
        });
    });

    // Add click event to p in mobile to scroll to corresponding h3 content
    const mobilePItems = ul.querySelectorAll("li p");
    mobilePItems.forEach(pItem => {
        pItem.addEventListener('click', function(e) {
        e.stopPropagation();
        const text = this.textContent.trim();
        const sourceH3Elements = document.querySelectorAll(".newsletter-right-section h3");
        
        sourceH3Elements.forEach(element => {
            if (element.textContent.trim() === text) {
            const elementPosition = element.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - 400;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            
            // Close the dropdown after clicking
            ul.style.display = 'none';
            }
        });
        });
    });
    }

    if(innerWidth > 768){
        const sliderContainer = document.querySelector(".slider-container .cmp-container");
        const sliderItems = document.querySelectorAll(".text.drop-down-slider li h2");
        const sourceHeadings = document.querySelectorAll(".newsletter-right-section h2");

        if (!sliderContainer || !sliderItems.length || !sourceHeadings.length) return;

        let lastScrollY = window.scrollY;

        // Map source H2 text -> slider LI
        const map = new Map();
        sliderItems.forEach((sliderH2) => {
            const li = sliderH2.closest("li");
            map.set(sliderH2.textContent.trim(), li);
        });

        function translateUlIfNeeded(activeLi) {
            const ul = document.querySelector(".text.drop-down-slider .cmp-text ul");
            if (!ul) return;

            const headerHeight = 139; // sticky header height
            const availableHeight = window.innerHeight - headerHeight;
            const ulHeight = ul.scrollHeight;

            // If UL fits completely, no translation needed
            if (ulHeight <= availableHeight) {
            ul.style.transform = `translateY(0px)`;
            ul.style.transition = 'transform 0.3s ease';
            return;
            }

            // Get position of active li relative to ul
            const activeLiTop = activeLi.offsetTop;
            const activeLiHeight = activeLi.offsetHeight;
            const activeLiBottom = activeLiTop + activeLiHeight;

            // Position active li at bottom of container
            let translateValue = activeLiBottom - availableHeight;

            // Don't translate if item is at top
            if (translateValue < 0) {
            translateValue = 0;
            }

            // Maximum translate = ul height - available viewport height
            const maxTranslate = ulHeight - availableHeight;

            // Cap translation to prevent over-scroll
            translateValue = Math.min(translateValue, maxTranslate);

            ul.style.transform = `translateY(-${translateValue}px)`;
            ul.style.transition = 'transform 0.3s ease';
        }

        function updateActiveSlider() {
            const currentScrollY = window.scrollY;
            const isScrollingDown = currentScrollY > lastScrollY;
            lastScrollY = currentScrollY;

            // Get the slider container's top position in viewport
            const containerTop = sliderContainer.getBoundingClientRect().top;

            let lastActiveLi = null;

            if (isScrollingDown) {
            // Scrolling forward: Add active class to all reached headings without removing existing ones
            sourceHeadings.forEach(heading => {
                const headingRect = heading.getBoundingClientRect();
                
                // Check if this heading has reached or passed the container top
                if (headingRect.top <= containerTop) {
                const li = map.get(heading.textContent.trim());
                if (li && !li.classList.contains("active")) {
                    li.classList.add("active");
                }
                lastActiveLi = li;
                }
            });
            } else {
            // Scrolling reverse: Remove active class from headings that are no longer reached
            sourceHeadings.forEach(heading => {
                const headingRect = heading.getBoundingClientRect();
                const li = map.get(heading.textContent.trim());
                
                if (headingRect.top <= containerTop) {
                // This heading is still reached, keep it active
                if (li && !li.classList.contains("active")) {
                    li.classList.add("active");
                }
                lastActiveLi = li;
                } else {
                // This heading is no longer reached, remove active
                if (li && li.classList.contains("active")) {
                    li.classList.remove("active");
                }
                }
            });
            }

            // If no heading has reached container top, activate first one
            if (!lastActiveLi && sliderItems.length > 0) {
            lastActiveLi = sliderItems[0].closest("li");
            lastActiveLi.classList.add("active");
            }

            if (lastActiveLi) {
            translateUlIfNeeded(lastActiveLi);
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
    }

    const isBlogsRewamp = document.querySelector(".website-blogs-rewamp");
  
    if (!isBlogsRewamp) {   
        const rightSection = document.querySelector(".blogcontainer .newsletter-right-section");
        
        if (rightSection) {
            const parent = rightSection.parentElement;
            if (parent) {
                const siblings = Array.from(parent.children);
                siblings.forEach((sibling) => {
                if (sibling !== rightSection && 
                    !sibling.classList.contains("newsletter-left-section") && 
                    !sibling.classList.contains("newsletter-right-section")) {
                    sibling.style.display = "none";
                }
                });
            }
        }
        // For regular pages: hide siblings of newsletter-right-section that don't have newsletter-left-section or newsletter-right-section class
    }

    const mainContainers = document.querySelectorAll(
        ".container.responsivegrid.box-container.blogcontainer.aem-GridColumn.aem-GridColumn--default--12");

    // Dsp-none to blank container
    if(mainContainers){
        mainContainers.forEach(mainContainer => {
            const innerContainers = mainContainer.querySelectorAll(":scope > .cmp-container");
            let hasContent = false;
            
            if(innerContainers){
                innerContainers.forEach(container => {

                    const meaningfulContent = container.querySelectorAll(
                        ":scope *:not(.aem-Grid):not(.container):not(.responsivegrid):not(.cmp-container)"
                    );

                    if (meaningfulContent.length > 0) {
                        hasContent = true;
                    }

                });
            }
            if(mainContainer){
                mainContainer.classList.toggle("dsp-block", hasContent);
                mainContainer.classList.toggle("dsp-none", !hasContent);
            }
        });
    }

});

