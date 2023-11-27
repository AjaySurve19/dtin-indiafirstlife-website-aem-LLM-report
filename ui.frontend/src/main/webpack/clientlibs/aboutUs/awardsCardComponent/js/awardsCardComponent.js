if ($(window).width() < 767) {
    $(".awards_card_container.award_card-slider .cmp-container").slick({
        slidesToShow: 1.25,
        slidesToScroll: 1,
        infinite: false,
        dots: false,
        arrows: false,
    });
}