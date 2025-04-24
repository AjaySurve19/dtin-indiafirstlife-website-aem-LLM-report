

// $(document).ready(function () {
//   npsSlickInit(".nps-slide");
// })

export function npsSlickInit(container) {
  // Destroy any existing slick instance
  if ($(container).hasClass('slick-initialized')) {
    $(container).slick('unslick');
  }

  // Reinitialize the slick slider
  $(container).slick({
    slidesToShow: 2,
    slidesToScroll: 2,
    infinite: true,
    dots: false,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 15000,
    responsive: [
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        }
      }
    ]
  });
}
