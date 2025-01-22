function initializeSlick(container) {
    $(container).slick({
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
                    dots: true,
                    slidesToScroll: 1
                }
            }
        ]
    });
}

function applySlickIfNeeded() {
    $('.how-to-buy-main .cmp-container').each(function() {
        if ($(this).find('.cmp-teaser').length > 4 || 
        window.matchMedia("(max-width: 1024px)").matches || 
        window.matchMedia("(max-width: 767px)").matches) 
        {
            initializeSlick(this);
        }
    });
    $('.three-card-row .cmp-container').each(function() {
        if (window.matchMedia("(max-width: 767px)").matches) 
        {
            if($(this).find('.cmp-teaser').length > 1){
                initializeSlick(this);
            }
        }
    });
}

applySlickIfNeeded();



