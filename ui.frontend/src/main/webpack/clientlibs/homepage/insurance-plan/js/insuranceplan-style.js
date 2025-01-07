$(document).ready(function () {
    const insurancePlanCards = document.querySelectorAll(".insurance-container .cmp-contentfragmentlist article");
    const insurancePlanCard = document.querySelectorAll(".insurance-container .cmp-contentfragmentlist article");
    if(insurancePlanCards.length > 1 || insurancePlanCard.length > 1 ){
        if (window.innerWidth <= 1024) {
            $('.insurance-container .cmp-contentfragmentlist , .insurance-productcontainer .cmp-container ').slick({
                responsive: [
                    {
                        breakpoint: 1025,
                        settings: {
                            dots: true,
                            infinite: false,
                            speed: 300,
                            slidesToShow: 2.1,
                            arrows: false,
                            slidesToScroll: 1
                        }
                    },
                    {
                        breakpoint: 901,
                        settings: {
                            dots: true,
                            infinite: false,
                            speed: 300,
                            slidesToShow: 2.1,
                            arrows: false,
                            slidesToScroll: 1
                        }
                    },
                    {
                        breakpoint: 768,
                        settings: {
                            dots: true,
                            infinite: false,
                            speed: 300,
                            slidesToShow: 1.5,
                            arrows: false,
                            slidesToScroll: 1
                        }
                    },
                    
                    {
                        breakpoint: 500,
                        settings: {
                            dots: true,
                            infinite: false,
                            speed: 300,
                            slidesToShow: 1.02,
                            arrows: false,
                            slidesToScroll: 1
                        }
                    }
                ]
            });
            // $('.insurance-container .cmp-contentfragmentlist').slick({
            //     responsive: [
            //         {
            //             breakpoint: 1024,
            //             settings: {
            //                 dots: true,
            //                 infinite: false,
            //                 speed: 300,
            //                 slidesToShow: 2,
            //                 arrows: false,
            //                 slidesToScroll: 1
            //             }
            //         },
            //         {
            //             breakpoint: 768,
            //             settings: {
            //                 dots: true,
            //                 infinite: false,
            //                 speed: 300,
            //                 slidesToShow: 1.02,
            //                 arrows: false,
            //                 slidesToScroll: 1
            //             }
            //         }
            //     ]
            // });        
        }
    }
});
