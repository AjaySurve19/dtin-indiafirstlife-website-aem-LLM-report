$(".fundslick").slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: false,
    dots: false,
    arrows: true,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 3,
                slidesToScroll: 1,

            }
        },
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 1.34,
                arrows: false,
                dots:true,
                slidesToScroll: 1
            }
        }]
});

// product suggestion slick
if (window.matchMedia("(max-width: 767px)").matches) {
    // Viewport is less or equal to 700 pixels wide
    $(".prod-card-main").slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: false,
        dots: false,
        arrows: true,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1.3,
                    arrows: false,
                    dots:true,
                    slidesToScroll: 1,
                    
                }
            }]
    });
  }
