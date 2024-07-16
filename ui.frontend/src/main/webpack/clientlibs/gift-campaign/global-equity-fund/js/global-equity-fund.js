import { ctaInteraction } from "../../../analytics/js/data-layer";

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
  document.querySelector('.global-equity-fund-main-container .slick-next').addEventListener('click', function () {
    ctaInteraction(document.querySelector('.global-equity-fund-cont .slick-next').innerHTML.trim(), document.querySelector('.global-equity-fund-cont .global-funds-crsl-contnr .draggable .slick-track .slick-active .equity-fund-texts .cmp-text p').innerHTML.trim() , 'Strategically Design Your Wealth With Six Elite Funds', '', '');
  });
  document.querySelector('.global-equity-fund-main-container .slick-prev').addEventListener('click', function () {
    ctaInteraction(document.querySelector('.global-equity-fund-cont .slick-prev').innerHTML.trim(), document.querySelector('.global-equity-fund-cont .global-funds-crsl-contnr .draggable .slick-track .slick-active .equity-fund-texts .cmp-text p').innerHTML.trim() , 'Strategically Design Your Wealth With Six Elite Funds', '', '');
  })
});




