if (window.matchMedia("(max-width: 767px)").matches) {
    initializeSlickSlider(); 
}

function initializeSlickSlider() {
    $(".quick-pay-tab-container > .cmp-container").slick({
      slidesToShow: 4,
      slidesToScroll: 1,
      dots: false,
      infinite: false,
      arrows: true,
      responsive: [
        {
          breakpoint: 767,
          settings: {
            slidesToShow: 1.1,
            arrows: false,
            dots: true,
          },
        },
      ],
    });
  }


//   function checkScreenSize() {
//     if (window.innerWidth < 767) {
//       initializeSlickSlider();
//     }
//   }
//   checkScreenSize();
  
//   window.addEventListener("resize", function () {
//     if (window.innerWidth < 767) {
//       initializeSlickSlider();
//     } else {
//     }
//   });
  