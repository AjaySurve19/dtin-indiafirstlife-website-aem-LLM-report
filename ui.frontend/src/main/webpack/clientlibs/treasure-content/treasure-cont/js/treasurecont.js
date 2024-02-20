// slick for treasure content card of photos
$('.fav-top-card >.cmp-container').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    dots: false,
    infinite: false,
    arrows: true,
    responsive: [
        {
            breakpoint: 767,
            settings: {
                slidesToShow: 4,
                arrows: false,
                dots: true,
        }
      },
    ]
  });