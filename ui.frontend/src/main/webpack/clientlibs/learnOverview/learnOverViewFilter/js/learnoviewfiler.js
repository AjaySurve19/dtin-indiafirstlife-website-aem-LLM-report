document.addEventListener("DOMContentLoaded", function () {
    const tabsContainer = document.querySelector(".learn-over-view-filter-cont .learno-filter-main-container");
    const tabs = document.querySelectorAll(".learno-tabs a");
    const tabForLeftRightScroll = document.querySelectorAll(".learno-tabs ");
    const leftArrowButton = document.querySelector(".nav-left-arrow");
    const rightArrowButton = document.querySelector(".nav-right-arrow");

    let clicked = false;

    // Function to calculate the width of a single tab
    function getTabWidth() {
        const tab = tabForLeftRightScroll[0].querySelector("a");
        const tabStyle = getComputedStyle(tab);
        const tabWidth =
            tab.offsetWidth +
            parseFloat(tabStyle.marginLeft) +
            parseFloat(tabStyle.marginRight);
        return tabWidth;
    }

    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    function updateScrollButtons() {
        if (tabsContainer.scrollLeft <= 0) {
            leftArrowButton.classList.add("disabled-the-arrow");
        } else {
            leftArrowButton.classList.remove("disabled-the-arrow");
        }

        if (tabsContainer.scrollLeft >= tabsContainer.scrollWidth - tabsContainer.offsetWidth) {
            rightArrowButton.classList.add("disabled-the-arrow");
        } else {
            rightArrowButton.classList.remove("disabled-the-arrow");
        }
    }

    // if (isInViewport(document.querySelector('.learno-tabs:last-child'))) {
    //   rightArrowButton.classList.add('disabled');
    // }
    // if (isInViewport(document.querySelector('.learno-tabs:first-child'))) {
    //   leftArrowButton.classList.add('disabled');
    // }

    // Function to smoothly scroll the tabs container
    function smoothScrollTabsContainer(targetScrollPosition) {
        const currentScrollPosition = tabsContainer.scrollLeft;
        const step = 10; // Adjust the step size based on desired smoothness
        const duration = 400; // Adjust the duration of the scroll animation
        const totalSteps = duration / step;
        const distance = targetScrollPosition - currentScrollPosition;
        let stepCount = 0;

        function scrollStep() {
            stepCount++;
            const progress = stepCount / totalSteps;
            tabsContainer.scrollLeft = currentScrollPosition + distance * ease(progress);

            if (stepCount < totalSteps) {
                requestAnimationFrame(scrollStep);
            } else {
                updateScrollButtons(); // Update scroll buttons after scroll animation is complete
            }
        }

        // Easing function for smooth animation
        function ease(t) {
            return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        }

        requestAnimationFrame(scrollStep);
    }

    if (leftArrowButton) {
        leftArrowButton.addEventListener("click", function () {
            const tabWidth = getTabWidth();
            const targetScrollPosition = tabsContainer.scrollLeft - tabWidth;
            smoothScrollTabsContainer(targetScrollPosition);

            // Disable left arrow if scroll position is at the beginning
            if (targetScrollPosition <= 0) {
                this.classList.add('disabled');
            } else {
                rightArrowButton.classList.remove('disabled');
            }
        });
    }

    if (rightArrowButton) {
        rightArrowButton.addEventListener("click", function () {
            const tabWidth = getTabWidth();
            const targetScrollPosition = tabsContainer.scrollLeft + tabWidth;
            smoothScrollTabsContainer(targetScrollPosition);

            // Disable right arrow if scroll position is at the end
            if (targetScrollPosition >= tabsContainer.scrollWidth - tabsContainer.offsetWidth) {
                this.classList.add('disabled');
            } else {
                leftArrowButton.classList.remove('disabled');
            }
        });
    }

    tabs.forEach((tab) => {
        tab.addEventListener("click", function (event) {
            if (event.target.getAttribute("href").startsWith("#")) {
                event.preventDefault(); // Prevent the default behavior of anchor tag
                event.stopImmediatePropagation();
                // Remove active class from all tabs
                $(".learno-tabs a").removeClass("active");
                // Add active class to the clicked tab
                $(this).addClass("active");
                clicked = true;
                // Remove scroll event listener temporarily
                window.removeEventListener("scroll", switchTabOnScroll);
                var menuTab = document.querySelector(".main-tab");
                menuTab.scrollLeft =
                    tab.offsetLeft - (menuTab.offsetWidth - tab.offsetWidth) / 2;
                $("html, body").animate(
                    {
                        scrollTop: $($.attr(this, "href")).offset().top - 200,
                    },
                    800,
                    function () {
                        // Reset clicked flag to false after animation is complete
                        clicked = false;
                        // Reattach scroll event listener
                        window.addEventListener("scroll", switchTabOnScroll);
                    }
                );
            }
        });
    });


    let container = document.querySelectorAll(".learnoview-maincontainer .learno-filter-main-container .learno-tabs");
    for (const element of container) {
        if (element) {
            if (element.querySelector("a").hasAttribute("href")) {
                let x = element.querySelector("a").getAttribute("href");
                if (x.startsWith("/in/en")) {
                    x = x.replace("/in/en", "");
                }
                if (window.location.href.includes(x)) {
                    document.querySelector(".learno-filter-main-container").scrollLeft =
                        element.offsetLeft;
                }
            }
        }
    }

    window.addEventListener("scroll", switchTabOnScroll);
    tabsContainer.addEventListener("scroll", updateScrollButtons); // Listen to scroll event on tabsContainer
});

function switchTabOnScroll() {
    const tabs = document.querySelectorAll(".learno-tabs a");
    const scrollPosition = window.scrollY;
    tabs.forEach((tab) => {
        const targetSectionId = tab.getAttribute("href");
        if (targetSectionId.startsWith("#")) {
            const targetSection = document.querySelector(targetSectionId);

            if (targetSection) {
                const sectionTop = targetSection.offsetTop - 200; // Adjusted for better accuracy
                const sectionHeight = targetSection.clientHeight;

                if (
                    scrollPosition >= sectionTop &&
                    scrollPosition < sectionTop + sectionHeight
                ) {
                    // Remove active class from all tabs
                    // Add active class to the current tab
                    tabs.forEach((t) => t.classList.remove("active"));
                    tab.classList.add("active");
                    var menuTab = document.querySelector(".main-tab");
                    menuTab.scrollLeft =
                        tab.offsetLeft - (menuTab.offsetWidth - tab.offsetWidth) / 2;
                }
            }
        }
    });
}
