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

const rewampBannerCards = document.querySelectorAll(".protect-term-insurance-rewamp .banner-card-redirect");

if(rewampBannerCards){
    rewampBannerCards.forEach(function (rewampBannerCard) {
        rewampBannerCard.addEventListener("click", function (event) {
            event.stopImmediatePropagation();
        });

        rewampBannerCard.querySelectorAll("[data-video-link]").forEach(function (element) {
            element.removeAttribute("data-video-link");
        });
    });
}
