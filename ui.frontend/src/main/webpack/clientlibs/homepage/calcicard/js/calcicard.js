$('.calci-card-section:not(.calci-card-section-rewamp) .calci-card-section__wrapper .cmp-container').each(function () {
    let hasActionContainer = $(this).find('.cmp-teaser__action-container').length > 0;
    let isOrgBullet = $(this).closest('.calci-card-section__org-bullet').length > 0;

    // let classname = 'cmp-teaser__action-container';
    if($(this).children().length == 1){
        $(this).addClass("one-calci-cards");
    }
    else if($(this).children().length > 1 && $(this).children().length <= 3){
        $(this).addClass("three-calci-cards");
    }
    else if($(this).children().length == 4){
        $(this).addClass("four-calci-cards");
    }

    if (isOrgBullet) {
        $(this).slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: false,
            dots: false,
            arrows: true,
            responsive: [
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1.19,
                        arrows: false,
                        slidesToScroll: 1,
                        dots: true
                    }
                },
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 2.3,
                        slidesToScroll: 1
                    }
                }
            ]
        });
    }
    else if (hasActionContainer) {
        if(($(this).children().length > 4 && window.innerWidth >= 768) || ($(this).children().length > 1 && window.innerWidth <= 768)){
            $(this).slick({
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
                            slidesToShow: 1.65,
                            arrows: false,
                            dots:true,
                            slidesToScroll: 1
                        }
                    }]
            });
        }
    }
    else{
        if(($(this).children().length > 3 && window.innerWidth >= 768) || ($(this).children().length > 1 && window.innerWidth <= 768)){
            $(this).slick({
                slidesToShow: 3,
                slidesToScroll: 1,
                infinite: false,
                dots: false,
                arrows: true,
                responsive: [
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 1.65,
                            arrows: false,
                            slidesToScroll: 1,
                            dots: true

                        }
                    },
                    {
                        breakpoint: 1024,
                        settings: {
                            slidesToShow: 2.3,
                            slidesToScroll: 1
                        }
                    }]
            });
        }
    }
});

$('.calci-card-section.calci-card-section-rewamp .calci-card-section__wrapper .cmp-container').each(function () {
    let hasActionContainer = $(this).find('.cmp-teaser__action-container').length > 0;
    let isOrgBullet = $(this).closest('.calci-card-section__org-bullet').length > 0;

    // let classname = 'cmp-teaser__action-container';
    if($(this).children().length == 1){
        $(this).addClass("one-calci-cards");
    }
    else if($(this).children().length > 1 && $(this).children().length <= 3){
        $(this).addClass("three-calci-cards");
    }
    else if($(this).children().length == 4){
        $(this).addClass("four-calci-cards");
    }

    if (isOrgBullet) {
        $(this).slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: false,
            dots: false,
            arrows: true,
            responsive: [
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1.19,
                        slidesToScroll: 1,
                    }
                },
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 2.3,
                        slidesToScroll: 1
                    }
                }
            ]
        });
    }
    else if (hasActionContainer) {
        if(($(this).children().length > 4 && window.innerWidth >= 768) || ($(this).children().length > 1 && window.innerWidth <= 768)){
            $(this).slick({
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
                            slidesToShow: 1.16,
                            slidesToScroll: 1
                        }
                    }]
            });
        }
    }
    else{
        if(($(this).children().length > 3 && window.innerWidth >= 768) || ($(this).children().length > 1 && window.innerWidth <= 768)){
            $(this).slick({
                slidesToShow: 3,
                slidesToScroll: 1,
                infinite: false,
                dots: false,
                arrows: true,
                responsive: [
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 1.65,
                            slidesToScroll: 1,

                        }
                    },
                    {
                        breakpoint: 1024,
                        settings: {
                            slidesToShow: 2.3,
                            slidesToScroll: 1
                        }
                    }]
            });
        }
    }
});
