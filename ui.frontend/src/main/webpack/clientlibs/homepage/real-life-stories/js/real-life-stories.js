

$(document).ready(function () {
  if ($(".reallifestories-cmp .realstories-main-container").length > 1) {
    $(".realstories-slick").slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      infinite: false,
      dots: false,
      arrows: true,
      responsive: [
        {
          breakpoint: 767,
          settings: {
            arrows: false,
            dots: true,
          }
        }]
  
    });
  }
})
