// function initializeSlick() {
//     $(".plan-option .cmp-container").slick({
//         slidesToShow: 4,
//         slidesToScroll: 1,
//         infinite: false,
//         dots: false,
//         arrows: true,
//         responsive: [
//             {
//                 breakpoint: 1024,
//                 settings: {
//                     slidesToShow: 2.5,
//                     slidesToScroll: 1,
//                 }
//             },
//             {
//                 breakpoint: 768,
//                 settings: {
//                     slidesToShow: 1.1,
//                     arrows: false,
//                     dots: true,
//                     slidesToScroll: 1
//                 }
//             }
//         ]
//     });
// }

// $(document).ready(function () {

//     // Handle tab clicks
//     $(".p-tab").click(function () {
//         if ($(".p-tab").length > 1) {
//             // Remove the 'active' class from all tabs and tab contents
//             $(".p-tab").removeClass("active");
//             $(".plan-maincontainer .c-tab").removeClass("active");

//             // Add the 'active' class to the clicked tab and corresponding tab content
//             var newactiveTab = $(this).attr("data-id");
//             let tabID = `#${newactiveTab}`;
//             $(tabID).parent().addClass('active')
//             $(this).addClass("active");
//             // $("c-tab").slick('refresh');
//             $('c-tab').slick('unslick');
//             if (window.matchMedia("(max-width: 767px)").matches) {

//                 initializeSlick();
//             }
//         }
//         // $("#" + newactiveTab + "c-tab").slick('refresh');
//     });

//     if (window.matchMedia("(max-width: 767px)").matches) {

//         initializeSlick();
//     }

// });

function initializeSlick(slickContainer) {
    console.log("Initializing slick for:", slickContainer);
    $(slickContainer).slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: false,
        dots: false,
        arrows: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2.5,
                    slidesToScroll: 1,
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1.1,
                    arrows: false,
                    dots: true,
                    slidesToScroll: 1
                }
            }
        ]
    });
}

$(document).ready(function () {
    // Handle tab clicks
    $(".p-tab").click(function () {
        var newActiveTab = $(this).attr("data-id");
        var tabID = "#" + newActiveTab;

        // Remove the 'active' class from all tabs and tab contents
        $(".p-tab").removeClass("active");
        $(".c-tab").removeClass("active");

        // Add the 'active' class to the clicked tab and corresponding tab content
        $(this).addClass("active");
        $(tabID).parent().addClass("active");

        // Unslick the carousel if it's already initialized
        $('.c-tab ' + activeTabId).slick('unslick');

        // Initialize slick for the new tab if on mobile (max-width: 767px)
        if (window.matchMedia("(max-width: 767px)").matches) {
            initializeSlick('.c-tab ' + tabID);
        }
    });

    // Initialize slick on page load for the active tab if on mobile (max-width: 767px)
    if (window.matchMedia("(max-width: 767px)").matches) {
        var activeTabId = "#" + $('.p-tab.active').attr('data-id');
        if (activeTabId) {
            initializeSlick('.c-tab ' + activeTabId);
        }
    }
});
