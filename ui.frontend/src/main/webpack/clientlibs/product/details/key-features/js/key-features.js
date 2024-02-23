$('.how-to-buybg .how-to-buy-main .cmp-container').slick({
    slidesToShow: 4,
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
                slidesToShow: 1.14,
                arrows: false,
                dots:true,
                slidesToScroll: 1
            }
        }]
});
       

$('.how-to-buybg-light .how-to-buy-main .cmp-container').slick({
    slidesToShow: 4,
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
                slidesToShow: 1.14,
                arrows: false,
                dots:true,
                slidesToScroll: 1
            }
        }]
});
