document.addEventListener('DOMContentLoaded', function() {
    $('.cards-with-direction-teaser:even').addClass('even-class');
    $('.cards-with-direction-teaser:odd').addClass('odd-class');

    $('.cards-with-direction-cont .cmp-container').slick({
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
                    slidesToShow: 1.55,
                    arrows: false,
                    dots:true,
                    slidesToScroll: 1.55,
                }
            }]
    });

    // $('.cards-with-direction-cont .cmp-container').each(function () {
        
    //     if(($(this).children().length > 3 && window.innerWidth >= 768) || ($(this).children().length > 1 && window.innerWidth <= 768)){
    //         $(this).slick({
    //             slidesToShow: 3,
    //             slidesToScroll: 1,
    //             infinite: false,
    //             dots: false,
    //             arrows: true,
    //             responsive: [
    //                 {
    //                     breakpoint: 768,
    //                     settings: {
    //                         slidesToShow: 1.55,
    //                         arrows: false,
    //                         slidesToScroll: 1
    //                     }
    //                 },
    //                 {
    //                     breakpoint: 1024,
    //                     settings: {
    //                         slidesToShow: 2.3,
    //                         slidesToScroll: 1
    //                     }
    //                 }]
    //         });
    //     }
    // });
});
