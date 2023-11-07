$(document).ready(function () {
  if (window.innerWidth > 319 && window.innerWidth < 769) {
    $(".kldc-body").slick({
      arrows: false,
      autoplay: false,
      slidesToShow: 1.20,
      slidesToScroll: 1,
      infinite: false
    });
  } else {
    console.log("Desktop View!!");
  }
});
