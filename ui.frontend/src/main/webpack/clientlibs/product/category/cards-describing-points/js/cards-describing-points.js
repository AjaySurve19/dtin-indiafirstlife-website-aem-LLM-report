if (window.matchMedia("(max-width: 1024px)").matches) {
    $('.cards-describing-points .card-data-container .cmp-container').slick({
        slidesToShow: 1.5,
        infinite: false,
        dots: true,
        arrows: false,
        fade: false,
    });
}
