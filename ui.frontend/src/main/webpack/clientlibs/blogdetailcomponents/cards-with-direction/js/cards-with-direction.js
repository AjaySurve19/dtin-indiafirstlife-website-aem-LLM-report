document.addEventListener('DOMContentLoaded', function() {
    $('.cards-with-direction-teaser:even').addClass('even-class');
    $('.cards-with-direction-teaser:odd').addClass('odd-class');

    $('.cards-with-direction-cont .cmp-container').slick({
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
                    slidesToShow: 1.3,
                    arrows: false,
                    dots:true,
                    slidesToScroll: 1,
                }
            }]
    });

});
