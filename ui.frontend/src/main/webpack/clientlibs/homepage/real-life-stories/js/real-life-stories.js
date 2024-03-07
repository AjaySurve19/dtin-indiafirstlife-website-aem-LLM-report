let classname="realstories-slick";
if ($(this).has('.' + classname).length > 1){
  $(this).slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    infinite: false,
    dots: false,
    arrows: true,
    responsive: [
        {
          breakpoint: 767,
          settings: {
            arrows:false,
            dots:true,
          }
        }]

});
}
