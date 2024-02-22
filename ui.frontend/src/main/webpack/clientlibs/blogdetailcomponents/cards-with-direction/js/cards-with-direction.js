// document.addEventListener('DOMContentLoaded', function() {
    // $('.cards-with-direction-teaser:even').addClass('even-class');
    // $('.cards-with-direction-teaser:odd').addClass('odd-class');

    $('.cards-with-direction-cont .cmp-container').each(function () {
        if($(this).children().length >=2 && window.innerWidth <= 767){
            $(this).slick({
                responsive: [
                    {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 1.157,
                            arrows: false,
                            dots:true,
                            slidesToScroll: 1,
                            infinite: false,
                        }
                    }]
            });
        }

    });
    
    


