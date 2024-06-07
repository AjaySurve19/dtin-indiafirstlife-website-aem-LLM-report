$(document).ready(function () {
  $(".global-funds-crsl-contnr >.cmp-container").slick({
    autoplay: true,
    autoplaySpeed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: false,
    dots: false,
    arrows: true,
    fade: true,
    slide: 'div',
    cssEase: 'linear',

    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: true,
          dots: false,
        },
      },
    ],
  });
});
