document.addEventListener("DOMContentLoaded", function () {
    $('.bl-sc-slider').slick({
        slidesToShow: 2.3,
        slidesToScroll: 1,
        infinite: false,
        dots: false,
        arrows: true,
        autoplay: false,
        responsive: [
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 1.1,
                    slidesToScroll: 1,
                }
            }
        ]
    });
})