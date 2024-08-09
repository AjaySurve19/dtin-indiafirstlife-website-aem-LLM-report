$('.git-city-graph-main-cont  >.cmp-container .gift-city-graphslick-main-cont >.cmp-container').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    dots: false,
    infinite: false,
    arrows: true,
});


$(document).ready(function(){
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
