var $visibleContainer = $(".protect-term-insurance").filter(function () {
    return $(this).is(":visible");
});

var bannerCount = $visibleContainer.find(".protect-term-slider .banner-card").length;

if(bannerCount > 1){
    $visibleContainer.find(".protect-term-slider").slick({
        slidesToShow: 1,
        slidesToScroll: 1,
        infinite: false,
        dots: true,
        arrows: false,
        responsive: [
            {
            breakpoint: 1024,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,

            }
            },
            {
            breakpoint: 768,
            settings: {
                slidesToShow: 1,
                arrows: false,
                dots: true,
                slidesToScroll: 1
            }
            }]
    });
}
