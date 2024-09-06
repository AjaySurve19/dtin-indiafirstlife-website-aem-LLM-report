$('.git-city-graph-main-cont  >.cmp-container .gift-city-graphslick-main-cont >.cmp-container').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    infinite: false,
    arrows: true,
});


$(document).ready(function(){
   
    let giftCityCard = $('.two-investment-main-cont .two-investment-card-cont .two-invest-card-teaser');
    if (giftCityCard.length > 2) {
        $('.two-investment-main-cont .two-investment-card-cont > .cmp-container').slick({
            slidesToShow: 2, // Default for larger screens
            slidesToScroll: 1,
            dots: true,
            infinite: false,
            arrows: false,
            responsive: [
                {
                    breakpoint: 768, // Mobile screen width breakpoint
                    settings: {
                        slidesToShow: 1, // Show 1 slide on mobile
                        slidesToScroll: 1,
                        dots: true, // Optional: Customize as needed
                        arrows: false, // Optional: Customize as needed
                    }
                }
            ]
        });
    }  
    
    

    if (innerWidth < 768) {
        $('.two-investment-main-cont .two-investment-card-cont > .cmp-container').slick({
            slidesToShow: 1,
            slidesToScroll: 1,
            dots: false,
            infinite: false,
            arrows: false,
            dots: true,
        });
    }
});
