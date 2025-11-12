// if (window.matchMedia("(max-width: 767px)").matches) {
//     $('.cards-describing-points .card-data-container .cmp-container').slick({
//         slidesToShow: 1.5,
//         infinite: false,
//         dots: true,
//         arrows: false,
//         fade: false,
//     });
// }

$(document).ready(function () {
  function setBoundries(slick, state) {
    if (state === "default") {
      slick.find("ul.slick-dots li").eq(4).addClass("n-small-1");
    }
  }

  // Slick Selector.
  var slickSlider = $(
    ".cards-describing-points .card-data-container .cmp-container"
  );
  var maxDots = 4;
  var transformXIntervalNext = -18;
  var transformXIntervalPrev = 18;

  slickSlider.on("init", function (event, slick) {
    $(this)
      .find("ul.slick-dots")
      .wrap("<div class='slick-dots-container'></div>");
    $(this)
      .find("ul.slick-dots li")
      .each(function (index) {
        $(this).addClass("dot-index-" + index);
      });
    $(this).find("ul.slick-dots").css("transform", "translateX(0)");
    setBoundries($(this), "default");
  });

  var transformCount = 0;
  slickSlider.on(
    "beforeChange",
    function (event, slick, currentSlide, nextSlide) {
      var totalCount = $(this).find(".slick-dots li").length;
      if (totalCount > maxDots) {
        if (nextSlide > currentSlide) {
          if (
            $(this)
              .find("ul.slick-dots li.dot-index-" + nextSlide)
              .hasClass("n-small-1")
          ) {
            if (
              !$(this).find("ul.slick-dots li:last-child").hasClass("n-small-1")
            ) {
              transformCount = transformCount + transformXIntervalNext;
              $(this)
                .find("ul.slick-dots li.dot-index-" + nextSlide)
                .removeClass("n-small-1");
              var nextSlidePlusOne = nextSlide + 1;
              $(this)
                .find("ul.slick-dots li.dot-index-" + nextSlidePlusOne)
                .addClass("n-small-1");
              $(this)
                .find("ul.slick-dots")
                .css("transform", "translateX(" + transformCount + "px)");
              var pPointer = nextSlide - 3;
              var pPointerMinusOne = pPointer - 1;
              $(this)
                .find("ul.slick-dots li")
                .eq(pPointerMinusOne)
                .removeClass("p-small-1");
              $(this)
                .find("ul.slick-dots li")
                .eq(pPointer)
                .addClass("p-small-1");
            }
          }
        } else {
          if (
            $(this)
              .find("ul.slick-dots li.dot-index-" + nextSlide)
              .hasClass("p-small-1")
          ) {
            if (
              !$(this)
                .find("ul.slick-dots li:first-child")
                .hasClass("p-small-1")
            ) {
              transformCount = transformCount + transformXIntervalPrev;
              $(this)
                .find("ul.slick-dots li.dot-index-" + nextSlide)
                .removeClass("p-small-1");
              var nextSlidePlusOne = nextSlide - 1;
              $(this)
                .find("ul.slick-dots li.dot-index-" + nextSlidePlusOne)
                .addClass("p-small-1");
              $(this)
                .find("ul.slick-dots")
                .css("transform", "translateX(" + transformCount + "px)");
              var nPointer = currentSlide + 3;
              var nPointerMinusOne = nPointer - 1;
              $(this)
                .find("ul.slick-dots li")
                .eq(nPointer)
                .removeClass("n-small-1");
              $(this)
                .find("ul.slick-dots li")
                .eq(nPointerMinusOne)
                .addClass("n-small-1");
            }
          }
        }
      }
    }
  );

  if (window.matchMedia("(max-width: 767px)").matches) {
    $(".cards-describing-points .card-data-container .cmp-container").slick({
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
            slidesToShow: 1.18,
            arrows: false,
            dots: true,
            slidesToScroll: 1
          }
        }]
    });
  }

  if (window.matchMedia("(max-width: 767px)").matches) {
    $(".cards-describing-points .why-five-crore-term .cmp-container").slick({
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
            slidesToShow: 1.2,
            arrows: true,
            dots: false,
            slidesToScroll: 1
          }
        }]
    });
  }
});
