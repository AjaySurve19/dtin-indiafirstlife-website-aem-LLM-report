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

    const isBlogsRewamp = document.querySelector(".hide-slide-container");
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
        // Only create and append p tag if hide-subheading class is not present
        if (document.querySelector('.hide-subheading')) {
            const p = document.createElement("p");
            p.textContent = el.textContent;
            currentLi.appendChild(p);
        }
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
    ul.style.display = 'none';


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
        // Only create and append p tag if hide-subheading class is not present
        if (document.querySelector('.hide-subheading')) {
            const p = document.createElement("p");
            p.textContent = el.textContent;
            currentLi.appendChild(p);
        }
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
        const sliderContainer = document.querySelector(".slider-container");
        const sliderCmpContainer = document.querySelector(".slider-container > .cmp-container");
        const sliderItems = document.querySelectorAll(".text.drop-down-slider li h2");
        const sourceHeadings = document.querySelectorAll(".newsletter-right-section h2");
        const rightSection = document.querySelector(".newsletter-right-section");

        if (!sliderContainer || !sliderCmpContainer || !sliderItems.length || !sourceHeadings.length || !rightSection) return;

        // Add position relative to slider-container
        sliderContainer.style.position = 'relative';

        // Remove position sticky from CSS and handle manually
        sliderCmpContainer.style.position = 'relative';
        sliderCmpContainer.style.top = '0';

        let lastScrollY = window.scrollY;
        const headerHeight = 139;
        let sliderStartOffset = null;
        let hasSetAbsolutePosition = false; // Track if we've set absolute position
        let persistedActiveLi = null;

        // Map source H2 text -> slider LI
        const map = new Map();
        sliderItems.forEach((sliderH2) => {
            const li = sliderH2.closest("li");
            map.set(sliderH2.textContent.trim(), li);
        });

        if (sliderItems.length > 0) {
            persistedActiveLi = sliderItems[0].closest("li");
        }

        function translateUlIfNeeded(activeLi) {
            const ul = document.querySelector(".text.drop-down-slider .cmp-text ul");
            const cmpText = document.querySelector(".text.drop-down-slider .cmp-text");
            if (!ul || !cmpText) return;

            const availableHeight = window.innerHeight - headerHeight;
            const ulHeight = ul.scrollHeight;

            // Set parent to relative for absolute positioning context
            cmpText.style.position = 'relative';
            
            // Always use absolute positioning
            ul.style.position = 'absolute';
            ul.style.transform = 'none';
            ul.style.transition = 'top 0.3s ease, bottom 0.3s ease';

            // If UL fits completely, anchor to top
            if (ulHeight <= availableHeight) {
                ul.style.top = '0';
                ul.style.bottom = 'unset';
                return;
            }

            // Check if content is fully scrolled
            const rightSectionRect = rightSection.getBoundingClientRect();
            const isContentFullyScrolled = rightSectionRect.bottom <= window.innerHeight;

            // Check if slider container is in absolute position (bottom mode)
            const isAbsolutePosition = sliderCmpContainer.style.position === 'absolute';

            // If slider is in absolute position, anchor ul to bottom
            if (isAbsolutePosition) {
                ul.style.top = 'unset';
                ul.style.bottom = '0';
                return;
            }

            // Calculate top position based on active item
            const activeLiTop = activeLi.offsetTop;
            const activeLiHeight = activeLi.offsetHeight;
            const activeLiBottom = activeLiTop + activeLiHeight;
            const listItems = Array.from(ul.querySelectorAll(":scope > li"));
            const activeIndex = listItems.indexOf(activeLi);

            // Maximum offset (when showing bottom items)
            const maxOffset = ulHeight - availableHeight;

            let topValue = 0;

            if (!isContentFullyScrolled) {
                // Keep active and next two items visible (if available).
                let targetOffset = activeLiBottom - availableHeight;

                if (activeIndex > -1 && listItems.length) {
                    const lookAheadIndex = Math.min(activeIndex + 2, listItems.length - 1);
                    const lookAheadLi = listItems[lookAheadIndex];
                    const lookAheadBottom = lookAheadLi.offsetTop + lookAheadLi.offsetHeight;
                    targetOffset = lookAheadBottom - availableHeight;
                }
                
                if (targetOffset > 0) {
                    topValue = -Math.min(targetOffset, maxOffset);
                } else {
                    topValue = 0;
                }
            } else {
                // Content fully scrolled - show bottom items
                topValue = -maxOffset;
            }

            ul.style.top = `${topValue}px`;
            ul.style.bottom = 'unset';
        }

        function updateActiveSlider() {
            const currentScrollY = window.scrollY;
            const isScrollingDown = currentScrollY > lastScrollY;
            lastScrollY = currentScrollY;

            // Calculate slider start position if not set
            if (sliderStartOffset === null) {
                sliderStartOffset = sliderContainer.getBoundingClientRect().top + window.scrollY - headerHeight;
            }

            // Calculate if all slider items are visible on screen
            const ul = document.querySelector(".text.drop-down-slider .cmp-text ul");
            const availableHeight = window.innerHeight - headerHeight;
            const isAllItemsVisible = ul ? ul.scrollHeight <= availableHeight : false;

            // Handle manual sticky positioning
            const scrollTop = window.scrollY;
            const rightSectionRect = rightSection.getBoundingClientRect();
            const isContentFullyScrolled = rightSectionRect.bottom <= window.innerHeight;

            // Check if newsletter-right-section bottom is visible in viewport
            const rightSectionBottomVisible = rightSectionRect.bottom <= window.innerHeight;

            if (scrollTop >= sliderStartOffset) {
                if (!rightSectionBottomVisible) {
                    // Newsletter section bottom not yet visible - keep sticky
                    sliderCmpContainer.style.position = 'fixed';
                    sliderCmpContainer.style.top = `${headerHeight}px`;
                    sliderCmpContainer.style.bottom = 'unset';
                    sliderCmpContainer.style.width = sliderContainer.offsetWidth + 'px';
                    hasSetAbsolutePosition = false; // Reset flag when going back to fixed
                } else {
                    // Newsletter section bottom is visible - make absolute
                    if (!hasSetAbsolutePosition) {
                        // First time setting to absolute - calculate and set position
                        sliderCmpContainer.style.position = 'absolute';
                        if (isAllItemsVisible) {
                            // All items visible - set top based on current scroll position
                            const currentTopPosition = scrollTop - sliderStartOffset;
                            sliderCmpContainer.style.top = `${currentTopPosition}px`;
                            sliderCmpContainer.style.bottom = 'unset';
                        } else {
                            // Items overflow - use bottom positioning
                            sliderCmpContainer.style.top = 'unset';
                            sliderCmpContainer.style.bottom = '0';
                        }
                        sliderCmpContainer.style.width = sliderContainer.offsetWidth + 'px';
                        hasSetAbsolutePosition = true; // Mark that we've set absolute position
                    }
                    // Don't update position again - let it scroll naturally with page
                }
            } else {
                // Not sticky yet - before scroll starts
                sliderCmpContainer.style.position = 'relative';
                sliderCmpContainer.style.top = '0';
                sliderCmpContainer.style.bottom = 'unset';
                sliderCmpContainer.style.width = 'auto';
            }

            // Get the slider container's top position in viewport
            const containerTop = sliderCmpContainer.getBoundingClientRect().top;

            let lastActiveLi = null;
            const viewportBottom = window.innerHeight;
            const bottomOffset = 100;

            if (isScrollingDown) {
                // Scrolling forward: Add active class to headings visible from bottom
                sourceHeadings.forEach((heading, index) => {
                    const headingRect = heading.getBoundingClientRect();
                    
                    // Check if heading is visible in viewport from bottom with 100px offset
                    if (headingRect.top <= viewportBottom - bottomOffset && headingRect.bottom > 0) {
                        const li = map.get(heading.textContent.trim());
                        if (li && !li.classList.contains("active")) {
                            li.classList.add("active");
                        }
                        lastActiveLi = li;
                    }
                });
                
                // If content fully scrolled, force activate last heading
                if (isContentFullyScrolled) {
                    const lastHeading = sourceHeadings[sourceHeadings.length - 1];
                    const lastLi = map.get(lastHeading.textContent.trim());
                    if (lastLi && !lastLi.classList.contains("active")) {
                        lastLi.classList.add("active");
                    }
                    lastActiveLi = lastLi;
                }
            } else {
                sourceHeadings.forEach((heading, index) => {
                    const headingRect = heading.getBoundingClientRect();
                    const li = map.get(heading.textContent.trim());
                    
                    if (headingRect.top <= containerTop + 50) {
                        // This heading is still reached, keep it active
                        if (li && !li.classList.contains("active")) {
                            li.classList.add("active");
                        }
                        lastActiveLi = li;
                    } else {
                        if (!isContentFullyScrolled && li && li.classList.contains("active")) {
                            li.classList.remove("active");
                        }
                    }
                });
                
                // If content fully scrolled, keep last heading active
                if (isContentFullyScrolled) {
                    const lastHeading = sourceHeadings[sourceHeadings.length - 1];
                    const lastLi = map.get(lastHeading.textContent.trim());
                    if (lastLi && !lastLi.classList.contains("active")) {
                        lastLi.classList.add("active");
                    }
                    lastActiveLi = lastLi;
                }
            }

            // If no heading is detected (e.g. long table block), keep previous active item.
            if (!lastActiveLi && persistedActiveLi) {
                lastActiveLi = persistedActiveLi;
            }

            // First-time fallback
            if (!lastActiveLi && sliderItems.length > 0) {
                lastActiveLi = sliderItems[0].closest("li");
                lastActiveLi.classList.add("active");
            }

            if (lastActiveLi) {
                persistedActiveLi = lastActiveLi;
                translateUlIfNeeded(lastActiveLi);
            }
        }

        // Run on scroll
        window.addEventListener("scroll", updateActiveSlider);
        
        // Handle resize
        window.addEventListener("resize", () => {
            sliderStartOffset = null;
            updateActiveSlider();
        });
        
        // Run once on load
        updateActiveSlider();

        // Click to scroll to h2 section
        sliderItems.forEach((sliderH2) => {
            sliderH2.addEventListener("click", function() {
                const text = this.textContent.trim();
                sourceHeadings.forEach((heading) => {
                    if (heading.textContent.trim() === text) {
                        const headerOffset = 120;
                        const elementPosition = heading.getBoundingClientRect().top + window.scrollY;
                        const offsetPosition = elementPosition - headerOffset;
                        
                        window.scrollTo({
                            top: offsetPosition,
                            behavior: "smooth"
                        });
                    }
                });
            });
        });

        // Click to scroll to h3 section (p tags in slider)
        const sliderPItems = document.querySelectorAll(".text.drop-down-slider li p");
        sliderPItems.forEach((sliderP) => {
            sliderP.addEventListener("click", function() {
                const text = this.textContent.trim();
                const sourceH3Elements = document.querySelectorAll(".newsletter-right-section h3");
                
                sourceH3Elements.forEach((heading) => {
                    if (heading.textContent.trim() === text) {
                        const headerOffset = 120;
                        const elementPosition = heading.getBoundingClientRect().top + window.scrollY;
                        const offsetPosition = elementPosition - headerOffset;
                        
                        window.scrollTo({
                            top: offsetPosition,
                            behavior: "smooth"
                        });
                    }
                });
            });
        });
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

