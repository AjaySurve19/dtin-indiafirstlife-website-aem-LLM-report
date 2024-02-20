$(".fundslick").slick({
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
                dots:true,
                slidesToScroll: 1
            }
        }]
});

// product suggestion slick
if (window.matchMedia("(max-width: 767px)").matches) {
    // Viewport is less or equal to 700 pixels wide
    $(".prod-card-main").slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: false,
        dots: false,
        arrows: true,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 1.18,
                    arrows: false,
                    dots:true,
                    slidesToScroll: 1,
                    
                }
            }]
    });
  }
  if (window.matchMedia("(max-width: 767px)").matches) {
    // Viewport is less or equal to 700 pixels wide
    $(".fundslick-mob").slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        infinite: false,
        dots: false,
        arrows: true,
        responsive: [
            {
              breakpoint: 768,
              settings: {
                  slidesToShow: 1.18,
                  arrows: false,
                  dots:true,
                  slidesToScroll: 1
              }
            }]
    });
  }

  // calender
document.addEventListener('DOMContentLoaded', function () {
    // from date
    var currentDate = new Date();
    if (document.querySelector('#frm-cal')) {
      var airDatepicker = new AirDatepicker('#frm-cal', {
        position({ $datepicker, $target, $pointer, done }) {
          let popper = Popper.createPopper($target, $datepicker, {
            placement: 'bottom',
            modifiers: [
              {
                name: 'flip',
                options: {
                  // fallbackPlacements: ['top', 'bottom'],
                  padding: {
                    top: 10
                  },
                  'z-index': 200
                }
              },
              {
                name: 'offset',
                options: {
                  offset: [0, 10]
                }
              },
              {
                name: 'arrow',
                options: {
                  element: $pointer
                }
              }
            ]
          })
  
  
          return function completeHide() {
            popper.destroy();
            done();
          }
        }, onSelect({ date, formattedDate, datepicker }) {
          if (document.querySelector(".calender-wrapper input").classList.contains("error-active")) {
            document.querySelector(".calender-wrapper input").classList.remove("error-active");
            document.querySelector(".calender-wrapper span").innerHTML = '';
          }
        },
        autoClose: true,
        // buttons: ['today', 'clear'],
        locale: {
          days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
          daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
          months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
          monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          // today: 'Today',
          // clear: 'Clear',
          dateFormat: 'dd/MM/yyyy',
          timeFormat: 'hh:mm aa',
          firstDay: 0
        },
        maxDate: currentDate,
      });
      airDatepicker.init();
    }

    // to date
    if (document.querySelector('#to-cal')) {
        var airDatepicker = new AirDatepicker('#to-cal', {
          position({ $datepicker, $target, $pointer, done }) {
            let popper = Popper.createPopper($target, $datepicker, {
              placement: 'bottom',
              modifiers: [
                {
                  name: 'flip',
                  options: {
                    // fallbackPlacements: ['top', 'bottom'],
                    padding: {
                      top: 10
                    },
                    'z-index': 200
                  }
                },
                {
                  name: 'offset',
                  options: {
                    offset: [0, 10]
                  }
                },
                {
                  name: 'arrow',
                  options: {
                    element: $pointer
                  }
                }
              ]
            })
    
    
            return function completeHide() {
              popper.destroy();
              done();
            }
          }, onSelect({ date, formattedDate, datepicker }) {
            if (document.querySelector(".calender-wrapper input").classList.contains("error-active")) {
              document.querySelector(".calender-wrapper input").classList.remove("error-active");
              document.querySelector(".calender-wrapper span").innerHTML = '';
            }
          },
          autoClose: true,
          // buttons: ['today', 'clear'],
          locale: {
            days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
            months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
            monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            // today: 'Today',
            // clear: 'Clear',
            dateFormat: 'dd/MM/yyyy',
            timeFormat: 'hh:mm aa',
            firstDay: 0
          },
          maxDate: currentDate,
        });
        airDatepicker.init();
      }
  });
  



// chart and tabs js
$(document).ready(function() {
    // Initial setup
    // $(".tab:first").addClass("active");
    // $(".tab-content:first").addClass("active");
  
    // Handle tab clicks
    $(".c-tab").click(function() {
      // Remove the 'active' class from all tabs and tab contents
      $(".c-tab").removeClass("active");
      $(".tab-content").removeClass("active");
  
      // Add the 'active' class to the clicked tab and corresponding tab content
      var activeTab = $(this).attr("data-tab");
      $("#" + activeTab).addClass("active");
      $(this).addClass("active");
    });
  });
  


  // js to show and hide details of cards
  $(".cards .return-btn").click(function () {
    var card = $(this).closest('.cards'); // Find the closest parent with the class 'cards'
    var limitData = card.find('.limit-data');
    var detailedData = card.find('.detailed-data');
  
    if (limitData.hasClass('active')) {
      limitData.removeClass('active');
      detailedData.addClass('active');
    } else if (detailedData.hasClass('active')) {
      detailedData.removeClass('active');
      limitData.addClass('active');
    }
  });

