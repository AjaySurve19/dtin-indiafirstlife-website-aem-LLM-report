import { ctaInteraction,fundperformancesinceinceptionSelection} from "../../../analytics/js/data-layer";
import { dropdownitems, charttokenization } from "./api";
import { individualfundDetails } from "./render"
document.addEventListener('DOMContentLoaded', function () {
  slickcardsinit();
  productslick();
  checkreturns();
  charttabclick();
  viewAllBtn();
  dropdownitems();
});

/**Slick to init the fund details cards */
export function slickcardsinit() {
  function setBoundaries(slick, state) {
    if (state === 'default') {
      slick.find('ul.slick-dots li').eq(4).addClass('n-small-1');
    }
  }

  $('.funddetails-cards .fundslick').each(function (index, element) {
    if(element.querySelectorAll(".cards").length > 3){
    if (element != null && element != undefined) {
      if (element.classList.contains('slick-initialized')) {
        $(element).slick('unslick');
      }


    }
    var slickSlider = $(this);
    var maxDots = 4;
    var transformXIntervalNext = -18;
    var transformXIntervalPrev = 18;

    slickSlider.on('init', function (event, slick) {
      slickSlider.find('ul.slick-dots').wrap("<div class='slick-dots-container'></div>");
      slickSlider.find('ul.slick-dots li').each(function (index) {
        $(this).addClass('dot-index-' + index);
      });
      slickSlider.find('ul.slick-dots').css('transform', 'translateX(0)');
      setBoundaries(slickSlider, 'default');
    });

    var transformCount = 0;
    slickSlider.on('beforeChange', function (event, slick, currentSlide, nextSlide) {
      var totalCount = slickSlider.find('.slick-dots li').length;
      if (totalCount > maxDots) {
        if (nextSlide > currentSlide) {
          if (slickSlider.find('ul.slick-dots li.dot-index-' + nextSlide).hasClass('n-small-1')) {
            if (!slickSlider.find('ul.slick-dots li:last-child').hasClass('n-small-1')) {
              transformCount = transformCount + transformXIntervalNext;
              slickSlider.find('ul.slick-dots li.dot-index-' + nextSlide).removeClass('n-small-1');
              var nextSlidePlusOne = nextSlide + 1;
              slickSlider.find('ul.slick-dots li.dot-index-' + nextSlidePlusOne).addClass('n-small-1');
              slickSlider.find('ul.slick-dots').css('transform', 'translateX(' + transformCount + 'px)');
              var pPointer = nextSlide - 3;
              var pPointerMinusOne = pPointer - 1;
              slickSlider.find('ul.slick-dots li').eq(pPointerMinusOne).removeClass('p-small-1');
              slickSlider.find('ul.slick-dots li').eq(pPointer).addClass('p-small-1');
            }
          }
        }
        else {
          if (slickSlider.find('ul.slick-dots li.dot-index-' + nextSlide).hasClass('p-small-1')) {
            if (!slickSlider.find('ul.slick-dots li:first-child').hasClass('p-small-1')) {
              transformCount = transformCount + transformXIntervalPrev;
              slickSlider.find('ul.slick-dots li.dot-index-' + nextSlide).removeClass('p-small-1');
              var nextSlidePlusOne = nextSlide - 1;
              slickSlider.find('ul.slick-dots li.dot-index-' + nextSlidePlusOne).addClass('p-small-1');
              slickSlider.find('ul.slick-dots').css('transform', 'translateX(' + transformCount + 'px)');
              var nPointer = currentSlide + 3;
              var nPointerMinusOne = nPointer - 1;
              slickSlider.find('ul.slick-dots li').eq(nPointer).removeClass('n-small-1');
              slickSlider.find('ul.slick-dots li').eq(nPointerMinusOne).addClass('n-small-1');
            }
          }
        }
      }
    });

    slickSlider.slick({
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
    });}
  });

  if (window.matchMedia("(max-width: 767px)").matches) {
    $('.fundslick-mob').each(function (index, element) {
      if(element.querySelectorAll(".cards").length > 1){
      if (element != null && element != undefined) {
        if (element.classList.contains('slick-initialized')) {
          $(element).slick('unslick');
        }


      }
      var slickSlider = $(this);
      var maxDots = 4;
      var transformXIntervalNext = -18;
      var transformXIntervalPrev = 18;

      slickSlider.on('init', function (event, slick) {
        slickSlider.find('ul.slick-dots').wrap("<div class='slick-dots-container'></div>");
        slickSlider.find('ul.slick-dots li').each(function (index) {
          $(this).addClass('dot-index-' + index);
        });
        slickSlider.find('ul.slick-dots').css('transform', 'translateX(0)');
        setBoundaries(slickSlider, 'default');
      });

      var transformCount = 0;
      slickSlider.on('beforeChange', function (event, slick, currentSlide, nextSlide) {
        var totalCount = slickSlider.find('.slick-dots li').length;
        if (totalCount > maxDots) {
          if (nextSlide > currentSlide) {
            if (slickSlider.find('ul.slick-dots li.dot-index-' + nextSlide).hasClass('n-small-1')) {
              if (!slickSlider.find('ul.slick-dots li:last-child').hasClass('n-small-1')) {
                transformCount = transformCount + transformXIntervalNext;
                slickSlider.find('ul.slick-dots li.dot-index-' + nextSlide).removeClass('n-small-1');
                var nextSlidePlusOne = nextSlide + 1;
                slickSlider.find('ul.slick-dots li.dot-index-' + nextSlidePlusOne).addClass('n-small-1');
                slickSlider.find('ul.slick-dots').css('transform', 'translateX(' + transformCount + 'px)');
                var pPointer = nextSlide - 3;
                var pPointerMinusOne = pPointer - 1;
                slickSlider.find('ul.slick-dots li').eq(pPointerMinusOne).removeClass('p-small-1');
                slickSlider.find('ul.slick-dots li').eq(pPointer).addClass('p-small-1');
              }
            }
          }
          else {
            if (slickSlider.find('ul.slick-dots li.dot-index-' + nextSlide).hasClass('p-small-1')) {
              if (!slickSlider.find('ul.slick-dots li:first-child').hasClass('p-small-1')) {
                transformCount = transformCount + transformXIntervalPrev;
                slickSlider.find('ul.slick-dots li.dot-index-' + nextSlide).removeClass('p-small-1');
                var nextSlidePlusOne = nextSlide - 1;
                slickSlider.find('ul.slick-dots li.dot-index-' + nextSlidePlusOne).addClass('p-small-1');
                slickSlider.find('ul.slick-dots').css('transform', 'translateX(' + transformCount + 'px)');
                var nPointer = currentSlide + 3;
                var nPointerMinusOne = nPointer - 1;
                slickSlider.find('ul.slick-dots li').eq(nPointer).removeClass('n-small-1');
                slickSlider.find('ul.slick-dots li').eq(nPointerMinusOne).addClass('n-small-1');
              }
            }
          }
        }
      });

      slickSlider.slick({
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
    });
  }
}


export function otherfundsSlick() {
  if (document.querySelector(".otherfunds .fundslick") != null && document.querySelector(".otherfunds .fundslick") != undefined) {
    
    if ($(".otherfunds .fundslick").hasClass('slick-initialized')) {
      $(".otherfunds .fundslick").slick('unslick');
    }
   
    function setBoundries(slick, state) {
      if (state === 'default') {
        slick.find('ul.slick-dots li').eq(4).addClass('n-small-1');
      }
    }
    // Slick Selector.
    var slickSlider = $('.otherfunds .fundslick');
    var maxDots = 4;
    var transformXIntervalNext = -18;
    var transformXIntervalPrev = 18;

    slickSlider.on('init', function (event, slick) {
      $(this).find('ul.slick-dots').wrap("<div class='slick-dots-container'></div>");
      $(this).find('ul.slick-dots li').each(function (index) {
        $(this).addClass('dot-index-' + index);
      });
      $(this).find('ul.slick-dots').css('transform', 'translateX(0)');
      setBoundries($(this), 'default');
    });

    var transformCount = 0;
    slickSlider.on('beforeChange', function (event, slick, currentSlide, nextSlide) {
      var totalCount = $(this).find('.slick-dots li').length;
      if (totalCount > maxDots) {
        if (nextSlide > currentSlide) {
          if ($(this).find('ul.slick-dots li.dot-index-' + nextSlide).hasClass('n-small-1')) {
            if (!$(this).find('ul.slick-dots li:last-child').hasClass('n-small-1')) {
              transformCount = transformCount + transformXIntervalNext;
              $(this).find('ul.slick-dots li.dot-index-' + nextSlide).removeClass('n-small-1');
              var nextSlidePlusOne = nextSlide + 1;
              $(this).find('ul.slick-dots li.dot-index-' + nextSlidePlusOne).addClass('n-small-1');
              $(this).find('ul.slick-dots').css('transform', 'translateX(' + transformCount + 'px)');
              var pPointer = nextSlide - 3;
              var pPointerMinusOne = pPointer - 1;
              $(this).find('ul.slick-dots li').eq(pPointerMinusOne).removeClass('p-small-1');
              $(this).find('ul.slick-dots li').eq(pPointer).addClass('p-small-1');
            }
          }
        }
        else {
          if ($(this).find('ul.slick-dots li.dot-index-' + nextSlide).hasClass('p-small-1')) {
            if (!$(this).find('ul.slick-dots li:first-child').hasClass('p-small-1')) {
              transformCount = transformCount + transformXIntervalPrev;
              $(this).find('ul.slick-dots li.dot-index-' + nextSlide).removeClass('p-small-1');
              var nextSlidePlusOne = nextSlide - 1;
              $(this).find('ul.slick-dots li.dot-index-' + nextSlidePlusOne).addClass('p-small-1');
              $(this).find('ul.slick-dots').css('transform', 'translateX(' + transformCount + 'px)');
              var nPointer = currentSlide + 3;
              var nPointerMinusOne = nPointer - 1;
              $(this).find('ul.slick-dots li').eq(nPointer).removeClass('n-small-1');
              $(this).find('ul.slick-dots li').eq(nPointerMinusOne).addClass('n-small-1');
            }
          }
        }
      }
    });
    let initflag = false;
    if (window.matchMedia("(max-width: 767px)").matches) {
      if ($(".otherfunds .fundslick .cards").length > 1) {
        initflag = true;
      }
    } else {
      if ($(".otherfunds .fundslick .cards").length >= 3) {
        initflag = true;
      }
    }
    if (initflag == true) {
      $(".otherfunds .fundslick").slick({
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
      initflag = false
    }
  }


}

/**Slick to init the Products suggestion cards*/
export function productslick() {

  // product suggestion slick
  //if (window.matchMedia("(max-width: 767px)").matches) {
  if ($(".prod-card-main").hasClass('slick-initialized')) {
    $(".prod-card-main").slick('unslick');
  }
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
          dots: true,
          slidesToScroll: 1,

        }
      }]
  });
  //}
}

/**Function To init Calender of from and to date */
function calenderinit() {
  // from date
  var inputField = document.querySelectorAll('.calInput');
  if (inputField.length > 0) {
      inputField.forEach(function (inputField) {
          if (!inputField.datePicker) {
              inputField.datePicker = datePicker;
              var datePicker = airDatePickerFn(inputField);
              inputField.datePicker = datePicker;

              // Event listener for input changes
              inputField.addEventListener('input', function (event) {
                  var inputValue = inputField.value;
                  var inputValue = inputField.value;

                  // Remove any characters that are not digits or slash (/)
                  var sanitizedValue = inputValue.replace(/[^\d\/]/g, '');
                  // Update the input field value with the sanitized value
                  inputField.value = sanitizedValue;
                  // Check if the input matches the format "dd/mm/yyyy" with slashes
                  if (/^\d{2}\/\d{2}\/\d{4}$/.test(inputValue)) {
                      var dateParts = inputValue.split('/');
                      var selectedDate = new Date(dateParts[2], dateParts[1] - 1, dateParts[0]);

                      // Check if the entered date is valid
                      if (!isNaN(selectedDate.getTime())) {
                          // Destroy existing datepicker instance
                          datePicker.destroy();

                          // Reinitialize datepicker with selected date
                          datePicker = airDatePickerFn(inputField);
                          datePicker.selectDate(selectedDate);
                          datePicker.show();
                      }
                  } else if (/^\d{1,2}$/.test(inputValue)) { // Check if input is one or two digits
                      if (parseInt(inputValue) > 31) return; // Prevent entering invalid day
                      if (inputValue.length === 2 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after day input
                  } else if (/^\d{2}\/\d{1,2}$/.test(inputValue)) { // Check if input is in format dd/m or dd/mm
                      var parts = inputValue.split('/');
                      if (parseInt(parts[1]) > 12) return; // Prevent entering invalid month
                      if (inputValue.length === 5 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after month input
                  } else if (/^\d{2}\/\d{2}\/\d{1,4}$/.test(inputValue)) { // Check if input is in format dd/mm/yyyy
                      if (inputValue.length > 10) {
                          inputField.value = inputValue.value.slice(0, 10);
                      }
                      if (inputValue.length === 10 && event.inputType !== 'deleteContentBackward') inputField.value += '/'; // Automatically add slash after year input
                  }

                  // Remove slash if user deletes it with backspace
                  if (event.inputType === 'deleteContentBackward' && inputValue.length === 2) {
                      inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
                  } else if (event.inputType === 'deleteContentBackward' && inputValue.length === 5) {
                      inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
                  } else if (event.inputType === 'deleteContentBackward' && inputValue.length === 10) {
                      inputField.value = inputValue.slice(0, -1); // Remove last character (slash)
                  }

                  if (inputValue == '') {
                      $(inputField).removeClass('error-active');
                      $(inputField).next('.error-txt').removeClass('d-block');
                  }
              });

              // Event listener for date selection
              datePicker.on('selectDate', function (date) {
                  var formattedDate = formatDate(date); // Custom function to format date as "dd/mm/yyyy"
                  inputField.value = formattedDate;
                  datePicker.hide();
              });

              inputField.addEventListener('keydown', function (event) {
                  if ((inputField.value.length === 2 || inputField.value.length === 5) && !['Backspace', 'Delete'].includes(event.key)) {
                      event.preventDefault(); // Prevent typing more than 2 digits for day and month
                  } else if (inputField.value.length >= 10 && !['Backspace', 'Delete'].includes(event.key)) {
                      if (inputField.value.length > 10) {

                          inputField.value = inputField.value.slice(0, 10);
                      }
                      event.preventDefault(); // Prevent typing more than 4 digits for year
                  }
              });
          }
      });
  }
}

/**Function to show the Check Returns cards */
export function checkreturns() {
  // js to show and hide details of cards
  $(".cards .return-btn").click(function () {
    var card = $(this).closest('.cards'); // Find the closest parent with the class 'cards'
    var limitData = card.find('.limit-data');
    var detailedData = card.find('.detailed-data');
    if (limitData.hasClass('active')) {
      limitData.removeClass('active');
      detailedData.addClass('active');
      $(this).text("View Details"); // Change button text to "View Limit"
    } else if (detailedData.hasClass('active')) {
      detailedData.removeClass('active');
      limitData.addClass('active');
      $(this).text("Check Return"); // Change button text to "View Details"
    }
  });
}


/**Function to switch cardspf Nav History */
function charttabclick() {
  $(".c-tab").click(function () {
    // Remove the 'active' class from all tabs and tab contents
    $(".c-tab").removeClass("active");
    $(".tab-content").removeClass("active");

    // Add the 'active' class to the clicked tab and corresponding tab content
    var activeTab = $(this).attr("data-tab");
    $("#" + activeTab).addClass("active");
    $(this).addClass("active");
  });
  $(".chart-table .filters li").click(function (event) {
    $(".chart-table .filters li").removeClass("active");
    $('.calender-input').val('');
    $('.calender-input').next('span').text("");
    $('.calender-input').next('span').removeClass('d-block');
    $('.calender-input').removeClass('error-active');
    $(this).addClass("active")
    fundperformancesinceinceptionSelection(document.querySelector(".ifl-fund-performance [data-dropdown-key='productuin'] .selectedText").innerHTML.includes("Select") ? "" : document.querySelector(".ifl-fund-performance [data-dropdown-key='productuin'] .selectedText").innerHTML,
      document.querySelector(".ifl-fund-performance [data-dropdown-key='fundname'] .selectedText").innerHTML.includes("Select") ? "" : document.querySelector(".ifl-fund-performance [data-dropdown-key='fundname'] .selectedText").innerHTML,
      document.querySelector(".ifl-fund-performance .individualcard [data-fundetails=riskcategory]").innerHTML.includes("Select") ? "" :document.querySelector(".ifl-fund-performance .individualcard [data-fundetails=riskcategory]").innerHTML,
      document.querySelector(".chart-table .filters li.active p").innerHTML, 'fund performance',
      document.querySelector(".ifl-fund-performance .individualcard [data-fundcode").getAttribute('data-fundcode')
      )
    charttokenization($(this).attr("data-tabkey"));
  })
}

/**Add Click on Viw Call Button of Cards to show and hide details  Individual Fund Details  */
export function viewAllBtn() {
  document.querySelectorAll(".ifl-fund-performance .funds .view-morebtn .view-btn").forEach(function (params) {

    params.addEventListener("click", function (event) {
      event.stopImmediatePropagation();
      event.stopPropagation();
      $('.calInput').each(function() {
        $(this).val("");
      })
      calenderinit()
      let ctaText = event.target.innerText.trim();
      let ctaTitle = "";
      if (event.target.closest('.funddetails-cards') != null) {
        ctaTitle = event.target.closest('.fund-cat.funds').querySelector(".title").innerText.trim();
      } else { 
        ctaTitle = event.target.closest('.otherfunds').querySelector(".title").innerText.trim()
      }
      let applicationId = "";
      let productId = ""
      let componentName = "fund performance";
      ctaInteraction(ctaText, ctaTitle, componentName,applicationId,productId);
      if (document.querySelector(".ifl-fund-performance .fund-detail-main").style.display == 'none' || document.querySelector(".ifl-fund-performance .fund-detail-main").style.display == 'none') {
        document.querySelector(".ifl-fund-performance .fund-detail-main").style.display = 'block';
      }
      document.querySelectorAll(".ifl-fund-performance .fund-cat").forEach(function (cards) {
        cards.style.display = 'none';
      });
      individualfundDetails(event);
      
      document.querySelectorAll('.dropdown-content').forEach(function (container) {
        container.classList.remove("dsp-block");
        container.classList.add("dsp-none");
      });
    })
  })
}

function datepickerformat(dateString) {
  // Create a new Date object from the provided date string
  var dateObject = new Date(dateString);

  // Extract year, month, and day from the date object
  var yyyy = dateObject.getFullYear();
  var mm = ('0' + (dateObject.getMonth() + 1)).slice(-2); // Month is zero-based
  var dd = ('0' + dateObject.getDate()).slice(-2);

  // Concatenate the components to form the desired format
  return yyyy + mm + dd;
}

function formatDateToYYYYMMDD(dateString) {
  // Split the date string into components
  var parts = dateString.split("/");

  // Rearrange the components to form the desired format
  var yyyy = parts[2];
  var mm = parts[1].padStart(2, '0'); // Ensure two digits for month
  var dd = parts[0].padStart(2, '0'); // Ensure two digits for day

  // Concatenate the components with no separator
  return yyyy + mm + dd;
}

// tabs issue

// Get the current URL
document.addEventListener('DOMContentLoaded', function () {
  const tabs = document.querySelectorAll('.learno-tabs a');

  tabs.forEach(tab => {
    tab.addEventListener('click', function () {
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
    });
  });

  let container = document.querySelectorAll('.learno-tabs');
  for (const element of container) {

    if (element) {
      if (element.querySelector("a").hasAttribute("href")) {
        let x = element.querySelector("a").getAttribute("href");
        if (x.startsWith("/in/en")) {
          x = x.replace("/in/en", "")
        }
        if (window.location.href.includes(x)) {
          document.querySelector(".learno-filter-main-container").scrollLeft = element.offsetLeft;
        }
      }
    }
  }
});

function airDatePickerFn(element) {
  let currentDate = new Date();
  var airDatepicker = new AirDatepicker((element), {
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

      let end;
      if (document.querySelector("#to-cal").value != "") {
        end = formatDateToYYYYMMDD(document.querySelector("#to-cal").value);
      } else {
        end = datepickerformat(new Date());
      }

      let req = {
        "StartDate": formatDateToYYYYMMDD(document.querySelector("#frm-cal").value),
        "EndDate": end,
        "calender": true
      }
      charttokenization(req);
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
  return airDatepicker;
}

function formatDate(date) {
  var day = date.getDate();
  var month = date.getMonth() + 1;
  var year = date.getFullYear();

  // Ensure two digits for day and month
  day = day < 10 ? '0' + day : day;
  month = month < 10 ? '0' + month : month;

  return day + '/' + month + '/' + year;
}