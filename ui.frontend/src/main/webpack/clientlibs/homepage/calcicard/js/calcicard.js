$('.calci-card-section .calci-card-section__wrapper .cmp-container').each(function () {
    let classname = 'cmp-teaser__action-container';
    if ($(this).has('.' + classname).length > 0) {
        console.log('this is working 1111');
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
    } else {
        console.log('this is working');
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
                        slidesToShow: 3,
                        slidesToScroll: 1
                    }
                }]
        });
    }
});
