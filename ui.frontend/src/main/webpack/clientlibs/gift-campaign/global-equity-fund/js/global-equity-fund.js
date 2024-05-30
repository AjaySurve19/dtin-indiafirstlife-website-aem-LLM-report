$(document).ready(function () {
  $(".global-funds-crsl-contnr >.cmp-container").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: false,
    dots: false,
    arrows: true,
    fade: true,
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
