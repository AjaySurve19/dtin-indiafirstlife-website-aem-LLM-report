$('.calci-card-section .calci-card-section__wrapper .cmp-container').each(function () {
    let classname = 'cmp-teaser__action-container';
    if ($(this).has('.' + classname).length > 0) {
        if($(this).children().length > 4){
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
                            slidesToShow: 1.55,
                            arrows: false,
                            dots:true,
                            slidesToScroll: 1
                        }
                    }]
            });
        }
    } else {
        if($(this).children().length > 3){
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
                            slidesToShow: 1.55,
                            arrows: false,
                            slidesToScroll: 1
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
