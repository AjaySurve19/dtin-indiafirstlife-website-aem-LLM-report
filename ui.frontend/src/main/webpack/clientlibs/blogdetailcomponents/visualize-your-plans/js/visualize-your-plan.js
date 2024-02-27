// document.addEventListener("DOMContentLoaded", function() {
//     const cardContainer = document.querySelector('.visualize-your-plan-tab-teaser-container .cmp-container');
//     const cards = document.querySelectorAll('.visualize-your-plan-teaser');
  
//     if (cards.length > 4) {
//       cardContainer.classList.add('overflow-scroll');
//     }
//   });

document.addEventListener("DOMContentLoaded", function() {
    const cardContainer = document.querySelector('.visualize-your-plan-tab-teaser-container .cmp-container');
    const cards = document.querySelectorAll('.visualize-your-plan-teaser');

    // Define the CSS class for overflow scroll
    const overflowScrollClass = 'overflow-scroll';

    // Function to check and add overflow-scroll class if needed
    function checkOverflow() {
        if (cards.length > 4) {
            cardContainer.classList.add(overflowScrollClass);
        } else {
            cardContainer.classList.remove(overflowScrollClass);
        }
    }

    // Check overflow initially
    checkOverflow();

    // Check overflow on window resize or other potential layout changes
    window.addEventListener('resize', checkOverflow);

    // If your content is dynamically loaded, consider adding an event listener
    // on the relevant parent element to detect changes and then call checkOverflow()
    // Example:
    // parentElement.addEventListener('change', checkOverflow);
});
