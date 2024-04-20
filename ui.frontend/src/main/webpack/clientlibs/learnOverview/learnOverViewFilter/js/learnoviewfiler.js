document.addEventListener("DOMContentLoaded", function () {
  const tabs = document.querySelectorAll(".learno-tabs a");

  let clicked = false;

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
        //   var menuTab = document.querySelector(".main-tab");
        //   menuTab.scrollLeft = tab.offsetLeft - (menuTab.offsetWidth - tab.offsetWidth) / 2;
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

  let container = document.querySelectorAll(".learno-tabs");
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
            //   var menuTab = document.querySelector(".main-tab");
            // menuTab.scrollLeft = tab.offsetLeft - (menuTab.offsetWidth - tab.offsetWidth) / 2;
        }
      }
    }
  });
}




window.addEventListener('load', function () {
    var tabs = document.querySelectorAll('.learno-tabs');
    var tabMenu = document.querySelector('.tabMenu');

    tabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            tabs.forEach(function (t) {
                t.classList.remove('activeTab');
            });
            tab.classList.add('activeTab');
            tabMenu.scrollLeft = tab.offsetLeft - (tabMenu.offsetWidth - tab.offsetWidth) / 2;
        });
    });
});


