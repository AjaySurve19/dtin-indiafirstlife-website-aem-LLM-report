$('.banner-left-carousel >.cmp-container').slick({
    slidesToShow: 2,
    slidesToScroll: 1,
    dots: false,
    infinite: false,
    arrows: true,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 1,
                infinite: false,
                dots: true
            }
        },
        {
            breakpoint: 767,
            settings: {
                slidesToShow: 1.25,
                arrows: false,
                dots: true,
        }
      },
    ]
  });