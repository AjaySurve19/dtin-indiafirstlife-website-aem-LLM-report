$('.calci-card-section .calci-card-section__wrapper .cmp-container').each(function () {
    let classname = 'cmp-teaser__action-container';
    if($(this).children().length == 1){
        $(this).addClass("one-calci-cards");
    }
    else if($(this).children().length > 1 && $(this).children().length <= 3){
        $(this).addClass("three-calci-cards");
    }
    else if($(this).children().length == 4){
        $(this).addClass("four-calci-cards");
    }
    if ($(this).has('.' + classname).length > 0) {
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
    } else {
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
