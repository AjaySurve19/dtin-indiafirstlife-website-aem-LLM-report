if (window.innerWidth <= 768) {
    $(".pointer-card_card--wrapper.pointer-cards-slick-init>.cmp-container").slick({
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    infinite: false,
                    dots: true,
                    arrows: false,
                    centerMode: true,
                    infinite: true,
                    variableWidth: true
                }
            }]
    });
}