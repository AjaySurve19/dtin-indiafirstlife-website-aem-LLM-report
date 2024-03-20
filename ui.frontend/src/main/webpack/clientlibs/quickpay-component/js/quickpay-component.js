// if (window.matchMedia("(max-width: 767px)").matches) {
//     initializeSlickSlider();
// }

// function initializeSlickSlider() {
//     $(".quick-pay-tab-container > .cmp-container").slick({
//       slidesToShow: 4,
//       slidesToScroll: 1,
//       dots: false,
//       infinite: false,
//       arrows: true,
//       responsive: [
//         {
//           breakpoint: 767,
//           settings: {
//             slidesToShow: 1.1,
//             arrows: false,
//             dots: true,
//           },
//         },
//       ],
//     });
//   }
// $(document).ready(function () {
//     if (window.innerWidth <= 768) {
//         $(".quick-pay-tab-container > .cmp-container").slick({
//             responsive: [
//                 {
//                     breakpoint: 767,
//                     settings: {
//                         dots: true,
//                         infinite: false,
//                         speed: 300,
//                         focusOnSelect: true,
//                         slidesToShow: 1.5,
//                         arrows: false,
//                         slidesToScroll: 1
//                     }
//                 }
//             ]
//         });
//     }
// });



// overflow-js-start

// document.addEventListener("DOMContentLoaded", function () {
//     var tabs = document.querySelectorAll('.cmp-tabs__tab');
//     var menuTab = document.querySelector('.cmp-tabs__tablist');

//     tabs.forEach(function (tab) {
//         tab.addEventListener('click', function () {
//             tabs.forEach(function (t) {
//                 t.classList.remove('activeTab');
//             });
//             tab.classList.add('activeTab');
//             menuTab.scrollLeft = tab.offsetLeft - (menuTab.offsetWidth - tab.offsetWidth) / 2;
//         });
//     });
// });

// overflow-js-End