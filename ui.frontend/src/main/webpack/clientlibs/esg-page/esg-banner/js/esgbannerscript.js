

$(document).ready(function () {

  if ($('.esg-banner .teaser-with-picture-tag').length > 1) {
    npsSlickInit(".esg-banner .cmp-container");
  }

})

export function npsSlickInit(container) {
  $(container).slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: false,
    dots: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          dots: true,
        }
      }]

  });
}