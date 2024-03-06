const cardlength= $('.explore-our-term-plan-cont-main').length;
if(cardlength > 1){
    $(".term-plan-main >.cmp-container").slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: false,
        dots: false,
        arrows: true,
        responsive: [
         
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 1,
              arrows: false,
              dots: true,
              slidesToScroll: 1
            }
          }]
      });
}
