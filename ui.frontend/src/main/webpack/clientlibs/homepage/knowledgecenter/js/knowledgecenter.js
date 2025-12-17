$(document).ready(function () {
  slickInit();
});

$(document).ready(function() {
  // Initial setup
  // $(".tab:first").addClass("active");
  // $(".tab-content:first").addClass("active");

  // Handle tab clicks
  $(".d-tabs").click(function () {
    if ($(".d-tabs").length > 1) {
      // Remove the 'active' class from all tabs and tab contents
      $(".d-tabs").removeClass("active");
      $(".klc-body-main .kldc-body").removeClass("active");

      // Add the 'active' class to the clicked tab and corresponding tab content
      var newactiveTab = $(this).attr("data-tab");
      $("#" + newactiveTab).addClass("active");
      $(this).addClass("active");
      // $(".kldc-body").slick('refresh');
      $('.kldc-body').slick('unslick');
      slickInit();
    }
    // $("#" + newactiveTab + ".kldc-body").slick('refresh');
  });
});


function slickInit() {
  if (window.innerWidth > 319 && window.innerWidth < 767) {
    $(".kldc-body-slick").each(function() {
      var isRewamp = $(this).closest('.blogs-rewamp').length > 0;
      $(this).slick({
        arrows: false,
        autoplay: false,
        slidesToShow: isRewamp ? 1.23 : 1.3,
        slidesToScroll: 1,
        infinite: false
      });
    });
  } else {
    console.log("Desktop View!!");
  }
}