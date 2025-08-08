document.addEventListener('DOMContentLoaded', function() {
    if($('.banner-cards .banner-cards-carousel').length > 0){
        $('.banner-cards .banner-cards-carousel > .cmp-container').slick({
            slidesToShow: 4,
            slidesToScroll: 1,
            infinite: false,
            dots: false,
            arrows: true,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 4,
                        slidesToScroll: 1,
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1.5,
                        arrows: false,
                        dots: true,
                        slidesToScroll: 1
                    }
                }
            ]
        });
    }  
    if ($('.talk-to-advisory .cmp-teaser__action-container').length > 0) {
        const actionLinks = document.querySelectorAll('.talk-to-advisory .cmp-teaser__action-container .cmp-teaser__action-link');
        actionLinks.forEach(link => {
            link.addEventListener('click', function (e) {
              if (this.getAttribute('href') === '#ask-expertheader') {
                e.preventDefault();
                $('.ask-expert-section').trigger('click');
              }
            });
        });
    }

})