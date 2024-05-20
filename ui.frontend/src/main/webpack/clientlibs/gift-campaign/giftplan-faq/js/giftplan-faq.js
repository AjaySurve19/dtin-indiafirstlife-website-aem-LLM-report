var acc = document.querySelectorAll( ".gift-plan-faq-confg .cmp-contentfragmentlist .cmp-contentfragment .cmp-contentfragment__elements .cmp-contentfragment__element--faqQuestion");

for (var i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function () {
    var panel = this.nextElementSibling;
    var isActive = this.classList.contains("active");

    // Close all panels and remove active class
    for (var j = 0; j < acc.length; j++) {
      acc[j].classList.remove("active");
      acc[j].nextElementSibling.style.display = "none";
    }

    // Toggle active class and show/hide panel
    if (!isActive) {
      this.classList.add("active");
      panel.style.display = "block";
    } else {
      this.classList.remove("active");
      panel.style.display = "none";
    }
  });
}

// document.addEventListener("DOMContentLoaded", function () {
//     let loadMoreButton = document.getElementById("load-more-button");
//     let faqItems = document.querySelectorAll(".gift-plan-faq-confg .cmp-contentfragmentlist .cmp-contentfragment");
//     let initiallyDisplayed = 5; 
//     for (let i = initiallyDisplayed; i < faqItems.length; i++) {
//         faqItems[i].classList.add("hidden");
//     }
//     if (faqItems.length > initiallyDisplayed) {
//         loadMoreButton.style.display = "block"; 
//     }
//     loadMoreButton.addEventListener("click", function () {
//         for (let i = initiallyDisplayed; i < faqItems.length; i++) {
//             faqItems[i].classList.toggle("hidden");
//         }
//         if (loadMoreButton.textContent === "Load More") {
//             loadMoreButton.textContent = "Load more";
//         } else {
//             loadMoreButton.textContent = "Load less";
//         }
//     });
// });

document.addEventListener("DOMContentLoaded", function () {
  let loadMoreButton = document.getElementById("load-more-button");
  let faqItems = document.querySelectorAll(".gift-plan-faq-confg .cmp-contentfragmentlist .cmp-contentfragment");
  let initiallyDisplayed = 5; 
  for (let i = initiallyDisplayed; i < faqItems.length; i++) {
      faqItems[i].classList.add("hidden");
  }
  if (faqItems.length > initiallyDisplayed) {
      loadMoreButton.style.display = "block"; 
  }
  loadMoreButton.addEventListener("click", function () {
      for (let i = initiallyDisplayed; i < faqItems.length; i++) {
          faqItems[i].classList.toggle("hidden");
      }
      if (loadMoreButton.textContent === "Load more") { 
          loadMoreButton.textContent = "Load less"; 
      } else {
          loadMoreButton.textContent = "Load more"; 
      }
  });
});

