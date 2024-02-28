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

    const overflowScrollClass = 'overflow-scroll';

    function checkOverflow() {
        if (cards.length > 4) {
            cardContainer.classList.add(overflowScrollClass);
        } else {
            cardContainer.classList.remove(overflowScrollClass);
        }
    }

    checkOverflow();

    window.addEventListener('resize', checkOverflow);

});
