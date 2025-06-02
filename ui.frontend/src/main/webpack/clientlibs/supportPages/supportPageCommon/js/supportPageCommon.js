$(document).ready(function () {
    if (window.matchMedia("(max-width: 767px)").matches) {
        $(".types-of-insurance .types-of-insurance-card-wrapper .cmp-container").slick({
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: false,
          dots: false,
          arrows: true,
          responsive: [
            {
              breakpoint: 1024,
              settings: {
                slidesToShow: 4,
                slidesToScroll: 1,
    
              }
            },
            {
              breakpoint: 768,
              settings: {
                slidesToShow: 1.2,
                arrows: false,
                dots: true,
                slidesToScroll: 1
              }
            }]
        });
    }
});