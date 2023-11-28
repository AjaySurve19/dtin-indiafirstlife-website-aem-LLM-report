$(".awards_card_container.award_card-slider .cmp-container").slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: false,
    dots: false,
    arrows: false,
    responsive: [
        {
            breakpoint: 767,
            settings: {
                slidesToShow: 1.25,
                dots: true
            }
        }
    ]  
});