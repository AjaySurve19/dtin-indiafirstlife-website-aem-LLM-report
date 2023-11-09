$('.award-recognision-main .cmp-container .award-card-container .cmp-container .award-teaser-container .cmp-container').slick({
    
     slidesToShow: 4,
     slidesToScroll: 1,
    infinite: false,
    dots: false,
    arrows: false,
    responsive: [
       
        {
            breakpoint: 400,
            settings: {
                slidesToShow: 1.3,
                arrows: false,
                slidesToScroll: 1
            }
        },
        {
            breakpoint: 1220,
            settings: {
                slidesToShow: 2.4,
                arrows: false,
                slidesToScroll: 1
            }
        }
        
       ]  
  
   
});

