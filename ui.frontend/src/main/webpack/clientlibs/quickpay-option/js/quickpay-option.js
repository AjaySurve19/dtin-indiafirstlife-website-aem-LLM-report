// over-flow-js-start

document.addEventListener("DOMContentLoaded", function () {
  var tabs = document.querySelectorAll(".cmp-tabs__tab");
  var menuTab = document.querySelector(".cmp-tabs__tablist");

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        t.classList.remove("activeTab");
      });
      tab.classList.add("activeTab");
      menuTab.scrollLeft =
        tab.offsetLeft - (menuTab.offsetWidth - tab.offsetWidth) / 2;
    });
  });
});

// over-flow-js-start

// slick-slider-js-start

document.addEventListener("DOMContentLoaded", function () {
  if (window.matchMedia("(max-width: 767px)").matches) {
    initializeSlickSlider();
  }

  // Add tab click function
  $(".cmp-tabs__tab").click(function () {
    let id = $(this).attr("id");
    let sliderParentEle = $(
      `[aria-labelledby=${id}] .quickpay-option-tab-ctnr > .cmp-container`
    );
    initializeSlickSliderRef(sliderParentEle);
  });
});

function initializeSlickSlider() {
  $(".quickpay-option-tab-ctnr > .cmp-container").slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    dots: true,
    infinite: false,
    arrows: true,
    responsive: [
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 4,
          slidesToShow: 1.20,
          arrows: false,
          dots: true,
        },
      },
    ],
  });
}

function initializeSlickSliderRef(sliderParentEle) {
  if (window.matchMedia("(max-width: 767px)").matches) {
    // Refresh the Slick Slider
    $(sliderParentEle).slick("refresh");
    // $(".quickpay-option-tab-ctnr > .cmp-container").slick("refresh");
  }
}
// slick-slider-js-end