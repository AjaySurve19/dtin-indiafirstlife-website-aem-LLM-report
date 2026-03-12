import { callGetSearchResultApi } from "./api";
import { renderSearchResult } from "./render";
import { getProductName } from "../../../customer-service/askexpert-form/js/biz";
import { replaceDomain } from "../../../common/common-style/js/replace-domain";
import { miciconClick, headerinternalSearch, speechtotextSearch } from "../../../analytics/js/data-layer";
import { sanitizeInput } from "../../../common/common-style/js/commonFn";

/* var header = document.querySelector('.header_container');

window.onscroll = function () {
  if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
    header.classList.add('header_fixed');
    header.classList.remove('header_relative');
  } else {
    header.classList.add('header_relative');
    header.classList.remove('header_fixed');
  }
}; */

var dropdown = document.querySelectorAll(".dropdown_container");
if (dropdown.length > 0) {
  dropdown.forEach(function (element) {
    element.addEventListener('click', function (event) {
      //closeDropdown();
      var selectContainer = event.target.querySelector('.dropdown-content')
      selectContainer = selectContainer != null ? selectContainer : event.target.nextElementSibling;

      if (selectContainer && selectContainer.classList.contains("dropdown-content")) {
        if (selectContainer.classList.contains("dsp-block")) {
          selectContainer.classList.add("dsp-none");
          selectContainer.classList.remove("dsp-block");
          event.target.closest(".dropdown_container").classList.remove("rotate_img");
          closeDropdown(selectContainer);
        } else {
          selectContainer.classList.add("dsp-block");
          if (document.querySelector(".desktopHumburger") && document.querySelector(".desktopHumburger").classList.contains('hidden')) {
            document.querySelector(".desktopHumburger").classList.remove("hidden");
          }
          if (document.querySelector('.menu-image') && document.querySelector('.menu-image').classList.contains('turnImg')) {
            document.querySelector('.menu-image').src = '/content/dam/ifliwebsite/header/menu.svg';
            document.querySelector('.turnImg').classList.remove('turnImg')
          }
          resetHam();
          if (document.getElementById('navbar-overlay-evt') && document.getElementById('navbar-overlay-evt').length > 0) {
            document.getElementById('navbar-overlay-evt').classList.add('dsp-none')
          }
          document.querySelector("body").style.overflow = "auto";
          selectContainer.classList.remove("dsp-none");
          event.target.closest(".dropdown_container").classList.add("rotate_img");
          closeDropdown(selectContainer);
        }
      }
    });
  });
}

var dropdownOptions = document.querySelectorAll(".dropdown-content");
if (dropdownOptions.length > 0) {
  dropdownOptions.forEach(function (element) {
    var selectedText = element;
    element.addEventListener('click', function (event) {
      var selectedDropdown = event.target.textContent;
      selectedText.previousElementSibling.textContent = selectedDropdown;
      try {
        if (event.currentTarget.classList.contains("dropdown-content")) {
          if (event.currentTarget.querySelector(".active")) {
            event.currentTarget.querySelector(".active").classList.remove("active");
          }
          if (event.target.tagName == 'LI') {
            event.target.classList.add("active");
          }
          else {
            event.target.parentElement.classList.add("active");
          }
        }
      } catch (error) {
        console.log(error);
      }

      if (event.target.tagName == "A") {
        event.target.parentNode.parentNode.classList.remove("dsp-block");
        event.target.parentNode.parentNode.classList.add("dsp-none");
      } else {

        event.target.parentNode.classList.remove("dsp-block");
        event.target.parentNode.classList.add("dsp-none");
      }
      event.target.closest(".dropdown_container").classList.remove("rotate_img");
    });
  });
}

// Close dropdown when clicking outside of it
document.addEventListener('click', function (event) {
  if (!event.target.closest('.dropdown_container')) {
    closeDropdown();
  }

  if ($(event.target).hasClass("notif_img_evt") || $(event.target).parents().hasClass("notificication_wrapper-evt")) {
    console.log('');
  } else {
    $('.notificication_wrapper-evt').addClass('dsp-none');
    if ($('.notificication_wrapper-notification_div.active').length > 0) {
      $('.notificication_wrapper-notification_div.active').removeClass('active');
    }
  }

  if ($(event.target).hasClass("header-search-open-evt") || $(event.target).parents().hasClass("search-search_wrapper_evt")) {
    // document.body.style.overflow = "hidden";
    console.log('');
  } else {
    clearSearchResult();
  }
});

document.addEventListener('click', function (e) {
  if (e.target && e.target.classList.contains('avaamo__icon')) {
    console.log(e);
    var headerSearchElement = document.querySelector('.header-search-open-evt');
    var navbarOverlayElement = document.getElementById('navbar-overlay-evt');
    if (headerSearchElement?.classList.contains('search-active')) {
      headerSearchElement.classList.remove('search-active');
      navbarOverlayElement.classList.add('dsp-none');
      $('.search-search_wrapper_evt').addClass('dsp-none');
      document.body.style.overflow = 'auto'
      resetHam();
    }
  }
});


if (document.querySelector('.header-search-open-evt')?.classList.contains('search-active')) {
  document.querySelector('.header-search-open-evt')?.classList.remove('search-active')
  $(this).addClass('dsp-none');
}

function closeDropdown(selectContainer) {
  document.querySelectorAll('.dropdown-content').forEach(function (dropdownContent) {
    if (dropdownContent !== selectContainer) {
      dropdownContent.classList.remove("dsp-block");
      dropdownContent.classList.add("dsp-none");
      dropdownContent.closest(".dropdown_container").classList.remove("rotate_img");
    }
  });
}

// hover navbar js start
// JavaScript for handling hover and showing dropdown menu
let navbarOverlay = "";
document.addEventListener("DOMContentLoaded", function () {

  $('.search_input_div-icon').on('click', function (event) {
    var inputValue = $(this).next().val().trim();
    var resultPagePath = replaceDomain($('#resultPagePath').val().trim());
    if (inputValue) {
      window.location.href = `${resultPagePath}?result=${sanitizeInput(inputValue)}`; // Redirect to the result page
    }
  })

  // Search Result logic
  $('#header-search-evt').on('keyup', function (event) {
    var inputValue = $(this).val().trim();
    if (inputValue != '') {
      $('.search_result_div-typing_state').removeClass('dsp-none');
      if (event.key === 'Enter') {
        var resultPagePath = replaceDomain($('#resultPagePath').val().trim());
        if (inputValue.length >= 3) {
          if (window.location.href.includes("wcmmode=disabled")) {
            window.location.href = `${resultPagePath}.html?result=${sanitizeInput(inputValue)}`; // Redirect to the result page
          } else {
            window.location.href = `${resultPagePath}?result=${inputValue}`;
          }
        }
        headerinternalSearch(inputValue, 'header search', '');
      } else {
        searchResultFn(inputValue);
      }
    } else {
      clearSearchResult();
    }
  });

  // Search Result logic

  const hoverItems = document.querySelectorAll('.hover-trigger');
  const navbarOverlay = document.getElementById('navbar-overlay-evt');
  /** On click Arrow Js Start*/
  hoverItems.forEach(item => {
    const contentId = item.id + '-drop';
    const content = document.getElementById(contentId);
    let addactive = "";

    item.addEventListener('click', function (event) {
      event.stopPropagation(); // Prevent the event from bubbling up to the document
      const isActive = item.classList.contains('active');
      addactive = event.target.closest('li');

      // Deactivate all other items
      hoverItems.forEach(otherItem => {
        const otherContentId = otherItem.id + '-drop';
        const otherContent = document.getElementById(otherContentId);
        const liactive = otherItem.closest('li');
        if (liactive) {
          liactive.classList.remove('active');
        }
        otherItem.classList.remove('active');
        otherContent.classList.remove('show');
      });

      if (isActive) {
        // Remove classes and revert changes
        item.classList.remove('active');
        content.classList.remove('show');
        if (addactive) {
          addactive.classList.remove('active');
        }
        document.querySelector("body").style.overflow = "auto";
        if (!document.querySelector('.menu-image').classList.contains('turnImg')) {
          navbarOverlay.classList.add('dsp-none');
        }
      } else {
        // Add classes and apply changes
        item.classList.add('active');
        content.classList.add('show');
        resetHam();
        if (addactive) {
          addactive.classList.add('active');
        }
        navbarOverlay.classList.remove('dsp-none');
        document.querySelector("body").style.overflow = "hidden";
        resetlognoti()

        // Calculate left position and apply margin-left only if data-apply-margin is true
        const shouldApplyMargin = item.getAttribute('data-apply-margin') === 'true';
        
        if (shouldApplyMargin) {
          const itemRect = item.closest('li').getBoundingClientRect();
          const leftValue = itemRect.left;
          
          if (content) {
            const desktopOpenState = content.querySelector('.desktop-open-state-header');
            if (desktopOpenState) {
              desktopOpenState.style.marginLeft = leftValue + 'px';
              desktopOpenState.classList.add("open-state-variation");
            }
          }
        }

        if ($('.desktopHumburger').hasClass("hidden")) {
          desktopHamburger.classList.remove("turnImg");
          navbarOverlay.classList.remove('dsp-none');
          desktopHamburger.src = "/content/dam/ifliwebsite/header/menu.svg";
          desktopHumburgerContent.classList.remove("hidden");
          document.querySelector("body").style.overflow = "hidden";

        }
      }
    });

    content.addEventListener('mouseover', function () {
      item.classList.add('active');
      content.classList.add('show');
      if (addactive) {
        addactive.classList.add('active');
      }
      navbarOverlay.classList.remove('dsp-none');
      document.querySelector("body").style.overflow = "hidden";
    });

    content.addEventListener('mouseout', function () {
      item.classList.remove('active');
      content.classList.remove('show');
      if (addactive) {
        addactive.classList.remove('active');
      }
      document.querySelector("body").style.overflow = "auto";
      navbarOverlay.classList.add('dsp-none');
    });
  });
  document.addEventListener('click', function (event) {
    let isClickInside = false;

    hoverItems.forEach(item => {
      const contentId = item.id + '-drop';
      const content = document.getElementById(contentId);

      if (item.contains(event.target) || content.contains(event.target)) {
        isClickInside = true;
      }
    });

    if (!isClickInside) {
      hoverItems.forEach(item => {
        const contentId = item.id + '-drop';
        const content = document.getElementById(contentId);
        const liactive = item.closest('li');

        if (liactive) {
          liactive.classList.remove('active');
        }
        item.classList.remove('active');
        if (document.querySelector('.desktopHumburger').classList.contains('hidden')) {
          navbarOverlay.classList.remove('dsp-none');
        }
        else if (content.classList.contains('show')) {  // Corrected this condition
          content.classList.remove('show');
          document.querySelector("body").style.overflow = "auto";
          navbarOverlay.classList.add('dsp-none');
        }
        else if (document.querySelector('.header-search-open-evt')?.classList.contains('search-active')) {
          navbarOverlay.classList.remove('dsp-none');
        }
      });
    }
  });
  /**On click Arrow Js End */
  /**  hover navbar js Start
  hoverItems.forEach(item => {
    const contentId = item.id + '-drop';
    const content = document.getElementById(contentId);
  
    item.addEventListener('mouseover', function () {
      item.classList.add('active');
      content.classList.add('show');
      navbarOverlay.classList.remove('dsp-none');
      document.querySelector("body").style.overflow = "hidden";
      // On hover of navbar the hambarburger closes.
      if ($('.desktopHumburger').hasClass("hidden")) {
        desktopHamburger.classList.remove("turnImg");
        navbarOverlay.classList.add('dsp-none');
        desktopHamburger.src = "/content/dam/ifliwebsite/header/menu.svg";
        desktopHumburgerContent.classList.remove("hidden");
        document.querySelector("body").style.overflow = "auto";
      }
    });
  
    item.addEventListener('mouseout', function () {
      item.classList.remove('active');
      content.classList.remove('show');
      document.querySelector("body").style.overflow = "auto";
      if (!$('.menu-image').hasClass('turnImg')) {
        navbarOverlay.classList.add('dsp-none');
      }
    });
  
    content.addEventListener('mouseover', function () {
      item.classList.add('active');
      content.classList.add('show');
      navbarOverlay.classList.remove('dsp-none');
      document.querySelector("body").style.overflow = "hidden";
    });
  
    content.addEventListener('mouseout', function () {
      item.classList.remove('active');
      content.classList.remove('show');
      document.querySelector("body").style.overflow = "auto";
      if (!$('.menu-image').hasClass('turnImg')) {
        navbarOverlay.classList.add('dsp-none');
      }
    });
  });
   hover navbar js End*/

  // desktop humburger after clicking of humburger show the drop down content start
  var desktopHamburger = document.querySelector(".header_desktop .top_header_wrapper .menu_sec .menu_wrap .menu-image");
  var desktopHumburgerContent = document.querySelector(".desktopHumburger");

  if (desktopHamburger != null) {
    desktopHamburger.addEventListener('click', function () {
      // Toggle active class for the hamburger icon
      if (desktopHamburger.classList.contains("turnImg")) {
        desktopHamburger.classList.remove("turnImg");
        desktopHamburger.src = "/content/dam/ifliwebsite/header/menu.svg";
        desktopHumburgerContent.classList.remove("hidden");
        navbarOverlay.classList.add('dsp-none');
        document.querySelector('body').style.overflow = "auto";
        document.documentElement.style.overflow = "auto";
        resetHam();
      } else {
        desktopHamburger.classList.add("turnImg");
        desktopHamburger.src = "/content/dam/ifliwebsite/header/discard-dark.png";
        desktopHumburgerContent.classList.add("hidden");
        navbarOverlay.classList.remove('dsp-none');
        document.querySelector('body').style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";
        const contents = document.querySelectorAll('.hover-show-content');
        let showClassFound = false;
  
        contents.forEach(content => {
          if (content.classList.contains('show')) {
            content.classList.remove('show');
            showClassFound = true;
          }
        });
  
        if (showClassFound) {
          document.querySelector("body").style.overflow = "hidden";
          navbarOverlay.classList.remove('dsp-none');
        } else {
          document.body.style.overflow = "hidden";
        }
      }
    });
  }

  // desktop humburger after clicking of humburger show the drop down content end

  //Option open after opening the humburger start
  var dropdownBtn = document.getElementById("dropdown-btn");
  var dropdownContent = document.getElementById("dropdown-content");
  if (dropdownBtn != null) {
    dropdownBtn.addEventListener("click", function () {
      if (dropdownContent.classList.contains("show")) {
        dropdownContent.classList.remove("show");
        dropdownBtn.innerText = "+";
      } else {
        dropdownContent.classList.add("show");
        dropdownBtn.innerText = "-";
      }
    });

    // Close the dropdown if the user clicks outside of it
    window.addEventListener("click", function (event) {
      if (!event.target.matches('#dropdown-btn')) {
        if (dropdownContent.classList.contains("show")) {
          dropdownContent.classList.remove("show");
          dropdownBtn.innerText = "+";
        }
      }
    });
  }
  //Option open after opening the humburger end

});


// Header click events
// $('.submenu-list-evt').on('click', function (e) {
//   e.preventDefault();
//   $(this).parent().toggleClass('active').next('.deskhumb-drop-suboption-div').toggleClass('dsp-none');
// })

// Initially open the first menu
// $('.submenu-list-evt').first().parent().addClass('active').next('.deskhumb-drop-suboption-div').removeClass('dsp-none');
if ($('.submenu-list-evt').length > 0) {
  $('.submenu-list-evt').on('click', function (e) {
    e.preventDefault();

    // Check if the clicked parent is already active
    var isActive = $(this).parent().hasClass('active');

    // Remove 'active' class from all parent elements
    $('.submenu-list-evt').parent().removeClass('active');

    // Hide all .deskhumb-drop-suboption-div elements
    $('.deskhumb-drop-suboption-div').addClass('dsp-none');

    // If the clicked parent is not active, toggle 'active' class and show corresponding .deskhumb-drop-suboption-div
    if (!isActive) {
      $(this).parent().addClass('active').next('.deskhumb-drop-suboption-div').removeClass('dsp-none');
    }
  });
}

if ($('.login-customer-evt').length > 0) {
  $('.login-customer-evt').on('click', function (e) {
    e.stopPropagation();
    $(this).toggleClass('open');
    $('.login-customer-submenu-evt').toggleClass('dsp-none');
  })
}
if ($('.login-dropdwn-evt li').length > 0) {
  $('.login-dropdwn-evt li').on('click', function (e) {
    e.stopPropagation();
  })
}
if ($('.toggle-mob-menu-evt').length > 0) {
  $('.toggle-mob-menu-evt').on('click', function () {
    $('.mobile_menu_container').removeClass('dsp-none');
    $('.sticky-nav-footer-container').addClass('dsp-none');
    $('body').css("overflow", "hidden");
  })
}

if ($('.mobile-menu-close-evt').length > 0) {
  $('.mobile-menu-close-evt').on('click', function () {
    $('.mobile_menu_container').addClass('dsp-none');
    $('.sticky-nav-footer-container').removeClass('dsp-none');
    $('body').css("overflow", "auto");
    resetHam();
  })
}

if ($('.mobile-menu-back-evt').length > 0) {
  $('.mobile-menu-back-evt').on('click', function () {
    $(this).parents('.mobile_menu_submenu-evt').addClass('dsp-none');
    if ($(this).parent('.mobile_menu_submenu-evt').next('.mobile_menu_submenu-evt').find('ul').length > 0) {
      $(this).parent('.mobile_menu_submenu-evt').next('.mobile_menu_submenu-evt').addClass('dsp-none');
      $(this).parent('.mobile_menu_submenu-evt').next('.mobile_menu_submenu-evt').find('ul').ad('dsp-none');
    }

  })
}

if ($('.mobile_menu_submenu-toggle-evt').length > 0) {
  $('.mobile_menu_submenu-toggle-evt').on('click', function (e) {
    e.preventDefault();
    if ($(this).parent('.mobile_menu_submenu-evt').next('.mobile_menu_submenu-evt').find('ul').length > 0) {
      $(this).parent('.mobile_menu_submenu-evt').next('.mobile_menu_submenu-evt').toggleClass('dsp-none');
      $(this).parent('.mobile_menu_submenu-evt').next('.mobile_menu_submenu-evt').find('ul').removeClass('dsp-none')
    } else {
      window.location.href = $(this).parent('.mobile_menu_submenu-evt')[0].getAttribute('href');
    }
  })
}

if ($('.mobile_more_submenu-toggle-evt').length > 0) {
  $('.mobile_more_submenu-toggle-evt').on('click', function () {
    $(this).next('.mobile_menu_submenu-evt').toggleClass('dsp-none');
    $(this).next('.mobile_menu_submenu-evt').children('.menu-main_plans').removeClass("dsp-none");
  })
}

if ($('#navbar-overlay-evt').length > 0) {
  $('#navbar-overlay-evt').on('click', function () {
    if (document.querySelector('.header-search-open-evt')?.classList.contains('search-active')) {
      document.querySelector('.header-search-open-evt')?.classList.remove('search-active')
      $(this).addClass('dsp-none');
      document.querySelector("body").style.overflow = "auto";
      $('.search-search_wrapper_evt').addClass('dsp-none');
    } else { $(this).addClass('dsp-none'); }
    resetHam();
    $('.desktopHumburger').removeClass('hidden');
    if ($('.turnImg').hasClass('turnImg')) {
      $('.menu-image').attr('src', '/content/dam/ifliwebsite/header/menu.svg');
      document.querySelector("body").style.overflow = "auto";
      $('.menu-image').removeClass('turnImg');
    }
  })
}
if ($('.notif_img_evt').length > 0) {
  $('.notif_img_evt').on('click', function () {
    $('.notificication_wrapper-evt').toggleClass('dsp-none');
    $("body").css("overflow", "auto");
    document.getElementById('navbar-overlay-evt').classList.add('dsp-none');
    if ($('.notificication_wrapper-notification_div.active').length > 0) {
      $('.notificication_wrapper-notification_div.active').removeClass('active');
    }
    resetHam();
    document.querySelector(".desktopHumburger").classList.remove("hidden");
    if (document.querySelector('.menu-image').classList.contains('turnImg')) {
      document.querySelector('.menu-image').src = '/content/dam/ifliwebsite/header/menu.svg';
      document.querySelector('.turnImg').classList.remove('turnImg')
    }
  });
}

if ($('.header-search-open-evt')?.length > 0) {
  $('.header-search-open-evt')?.on('click', function () {
    $('.search-search_wrapper_evt').removeClass('dsp-none');
    $('.header-search-open-evt')?.addClass('search-active');
    if (document.querySelector('.header-search-open-evt')?.classList.contains('search-active')) {
      document.getElementById('navbar-overlay-evt').classList.remove('dsp-none');
      const contents = document.querySelectorAll('.hover-show-content');
      let showClassFound = false;

      contents.forEach(content => {
        if (content.classList.contains('show')) {
          content.classList.remove('show');
          showClassFound = true;
        }
      });

      if (showClassFound) {
        document.querySelector("body").style.overflow = "hidden";
        navbarOverlay.classList.add('dsp-none');
      } else {
        document.body.style.overflow = "hidden";
      }
      // Add the condition check and termination logic here
      if (!document.querySelector('.menu-image').classList.contains('turnImg')) {
        document.getElementById('navbar-overlay-evt').classList.remove('dsp-none');
      }
    }
    $('#header-search-evt').focus();
    if (document.querySelector('.menu-image').classList.contains('turnImg')) {
      document.querySelector('.menu-image').src = '/content/dam/ifliwebsite/header/menu.svg';
      document.querySelector(".desktopHumburger").classList.remove("hidden");
      document.querySelector('.turnImg').classList.remove('turnImg')
      document.getElementById('navbar-overlay-evt').classList.add('dsp-none');
    }
  })
}

if ($('.search_input_div-close_evt').length > 0) {
  $('.search_input_div-close_evt').on('click', function () {
    $('.search-search_wrapper_evt').addClass('dsp-none');
    if (document.querySelector('.header-search-open-evt')?.classList.contains('search-active')) {
      document.querySelector('.header-search-open-evt')?.classList.remove('search-active')
      document.getElementById('navbar-overlay-evt').classList.add('dsp-none');
    }
    resetHam();
    document.querySelector('.menu-image').src = '/content/dam/ifliwebsite/header/menu.svg';
    document.querySelector("body").style.overflow = "auto";
    clearSearchResult();
  })
}
// $('.main-mobile_heading_toggle_evt').on('click', function (e) {
//   e.preventDefault();
//   $(this).parent('.main-mobile_heading_evt').toggleClass('active').next('.menu-main_plans').toggleClass('dsp-none');
// })
if ($('.main-mobile_heading_toggle_evt').length > 0) {
  $('.main-mobile_heading_toggle_evt').on('click', function (e) {
    e.preventDefault();

    // Check if the clicked parent is already active
    var isActive = $(this).parent().hasClass('active');

    // Remove 'active' class from all parent elements
    $('.main-mobile_heading_toggle_evt').parent().removeClass('active');

    // Hide all .deskhumb-drop-suboption-div elements
    $('.menu-main_plans').addClass('dsp-none');

    // If the clicked parent is not active, toggle 'active' class and show corresponding .deskhumb-drop-suboption-div
    if (!isActive) {
      $(this).parent().addClass('active').next('.menu-main_plans').removeClass('dsp-none');
    }
  });
}


// $('.more-submenu_list_toggle_evt').on('click', function (e) {
//   e.preventDefault();
//   $(this).parent('.more-submenu_list_evt').toggleClass('active').next('.more-submenu_list').toggleClass('dsp-none');
// })

if ($('.more-submenu_list_toggle_evt').length > 0) {

  $('.more-submenu_list_toggle_evt').on('click', function (e) {
    e.preventDefault();

    // Check if the clicked parent is already active
    var isActive = $(this).parent().hasClass('active');

    // Remove 'active' class from all parent elements
    $('.more-submenu_list_toggle_evt').parent().removeClass('active');

    // Hide all .deskhumb-drop-suboption-div elements
    $('.more-submenu_list').addClass('dsp-none');

    // If the clicked parent is not active, toggle 'active' class and show corresponding .deskhumb-drop-suboption-div
    if (!isActive) {
      $(this).parent('.more-submenu_list_evt').addClass('active').next('.more-submenu_list').removeClass('dsp-none');
    }
  });
}




// $('#header-search-evt').on('keyup', function () {
//   if ($(this).val() != '') {
//     $('.search_result_div-typing_state').removeClass('dsp-none');
//     // $('.search_result_div-popular_searches_div').addClass('dsp-none');
//   } else {
//     $('.search_result_div-typing_state').addClass('dsp-none');
//     $('.search_result_div-popular_searches_div').removeClass('dsp-none');
//   }
// })

function startDictation() {
  if (window.hasOwnProperty('webkitSpeechRecognition')) {
    var recognition = new webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    var originalPlaceholder;
    //recognition.lang = "en-US";
    if (window.location.href.indexOf("/hi") > -1) {
      recognition.lang = "hi";
      var id = document.querySelectorAll('#header-search-evt');
      for (var i = 0; i < id.length; i++) {
        originalPlaceholder = id[i].placeholder;
        id[i].placeholder = "अब बोलें...";
      }
    } else if (window.location.href.indexOf("/gujarati") > -1) {
      recognition.lang = "gu";
      var id = document.querySelectorAll('#header-search-evt');
      for (var i = 0; i < id.length; i++) {
        originalPlaceholder = id[i].placeholder;
        id[i].placeholder = "હવે બોલો...";
      }
    } else if (window.location.href.indexOf("/oriya") > -1) {
      recognition.lang = "or";
      var id = document.querySelectorAll('#header-search-evt');
      for (var i = 0; i < id.length; i++) {
        originalPlaceholder = id[i].placeholder;
        id[i].placeholder = "ଏବେ କୁହନ୍ତୁ...";
      }
    } else if (window.location.href.indexOf("/bengali") > -1) {
      recognition.lang = "bn";
      var id = document.querySelectorAll('#header-search-evt');
      for (var i = 0; i < id.length; i++) {
        originalPlaceholder = id[i].placeholder;
        id[i].placeholder = "এখন বলো...";
      }
    } else if (window.location.href.indexOf("/tamil") > -1) {
      recognition.lang = "ta";
      var id = document.querySelectorAll('#header-search-evt');
      for (var i = 0; i < id.length; i++) {
        originalPlaceholder = id[i].placeholder;
        id[i].placeholder = "இப்பொழுது பேசவும்...";
      }
    } else if (window.location.href.indexOf("/telugu") > -1) {
      recognition.lang = "te";
      var id = document.querySelectorAll('#header-search-evt');
      for (var i = 0; i < id.length; i++) {
        originalPlaceholder = id[i].placeholder;
        id[i].placeholder = "ఇప్పుడు మాట్లాడు...";
      }
    } else if (window.location.href.indexOf("/marathi") > -1) {
      recognition.lang = "mr";
      var id = document.querySelectorAll('#header-search-evt');
      for (var i = 0; i < id.length; i++) {
        originalPlaceholder = id[i].placeholder;
        id[i].placeholder = "आता बोला...";
      }
    } else if (window.location.href.indexOf("/kannada") > -1) {
      recognition.lang = "kn";
      var id = document.querySelectorAll('#header-search-evt');
      for (var i = 0; i < id.length; i++) {
        originalPlaceholder = id[i].placeholder;
        id[i].placeholder = "ಈಗ ಮಾತನಾಡಿರಿ...";
      }
    } else if (window.location.href.indexOf("/malayalam") > -1) {
      recognition.lang = "ml";
      var id = document.querySelectorAll('#header-search-evt');
      for (var i = 0; i < id.length; i++) {
        originalPlaceholder = id[i].placeholder;
        id[i].placeholder = "ഇപ്പോൾ സംസാരിക്കുക...";
      }
    } else {
      recognition.lang = "en-US";
      var id = document.querySelectorAll('#header-search-evt');
      for (var i = 0; i < id.length; i++) {
        originalPlaceholder = id[i].placeholder;
        id[i].placeholder = "Speak Now...";
      }
    }
    $(".search_input_div-speak_evt").prev().addClass("pulse-ring");
    recognition.start();
    recognition.onresult = function (e) {
      var id = document.querySelectorAll('#header-search-evt');
      for (var i = 0; i < id.length; i++) {
        id[i].value = e.results[0][0].transcript;
        id[i].placeholder = originalPlaceholder;
        searchResultFn(id[0].value, true);
      }
      $(".search_input_div-speak_evt").prev().removeClass("pulse-ring");
      recognition.stop();
      // searchRedirect(e.results[0][0].transcript+"&voicesearch=true");
      //   document.getElementById('labnol').submit();
      // getData();
      console.log('e: ', e);
    };
    recognition.onerror = function (e) {
      $(".search_input_div-speak_evt").prev().removeClass("pulse-ring");
      recognition.stop();
    }
  }
}
if ($(".search_input_div-speak_evt").length > 0) {
  $(".search_input_div-speak_evt").click(function () {
    startDictation();
    miciconClick("header search", "");
  });
}

function searchResultFn(inputValue, usedVoiceSearch) {
  // Check if input value is at least 3 characters long and if result count exists
  if (inputValue.length >= 3) {
    var count = $('.resultCount').map(function () {
      return $(this).val().trim();
    }).get();

    callGetSearchResultApi(inputValue)
      .then(function (res) {
        let resultData = res?.searchResult || [];
        let assetData = res?.assetResult || [];
        let cfResult = res?.cfResult || [];

        // Check if any results are found
        if (resultData.length > 0 || assetData.length > 0 || cfResult.length > 0) {
          // Render search results and return true
          renderSearchResult(resultData, assetData, cfResult, parseInt(count[0]));
          // document.querySelectorAll(".searchresultstate h3 a").addEventListener("click",function(event){
          if (usedVoiceSearch == true) {
            speechtotextSearch(inputValue, document.querySelectorAll(".search-search_wrapper .searchresultstate  h3").length, 'header search', '');
          }
          // });
          return true;
        } else {
          // If no results found, return false
          return false;
        }
      })
      .then(function (resultsFound) {
        if (resultsFound) {
          // Show search results if found
          $('.search_result_div-default').removeClass("dsp-none").addClass("dsp-block");
          $('.search_result_div-no_results').removeClass('dsp-block').addClass('dsp-none'); // Hide no results found message

          $('.popular_searches_div-popular_searches .searchopenstate').toggleClass("dsp-block dsp-none");
          $('.popular_searches_div-popular_searches .searchresultstate').toggleClass("dsp-none dsp-block");
          $('.popular_searches_div-popular_searches .searchresultstate').addClass('apiHit');
          if ($('.popular_searches_div-popular_searches .searchresultstate').hasClass('apiHit')) {
            $('.popular_searches_div-popular_searches .searchresultstate').addClass('dsp-block').removeClass('dsp-none');
          }
        } else {
          // No search results found
          const inputValue = $('#header-search-evt').val();
          if (inputValue.length >= 3) {
            // Show no results message
            $('.search_result_div-no_results').removeClass('dsp-none').addClass('dsp-block');
            $('.search_result_div-no_results .no_results-heading .searchword').text(' ' + inputValue);
          }

          // Hide search results
          $('.search_result_div-default').addClass("dsp-none");

          // Hide search result state
          $('.popular_searches_div-popular_searches .searchopenstate').addClass("dsp-none");
          $('.popular_searches_div-popular_searches .searchresultstate').removeClass("dsp-block").addClass("dsp-none");
          $('.popular_searches_div-popular_searches .searchresultstate').removeClass('apiHit');
        }
      })
      .catch(function (error) {
        console.error(error);
      });
  }
}

function clearSearchResult() {
  // Hide search wrapper and reset search input
  // $('.search-search_wrapper_evt').addClass('dsp-none');
  if ($('#header-search-evt').length > 0) {
    $('#header-search-evt').val('');
    // Clear search results state for popular searches
    $('.popular_searches_div-popular_searches .searchresultstate').html("");

    // Show popular searches if hidden
    $('.popular_searches_div-popular_searches .searchopenstate').removeClass("dsp-none").addClass("dsp-block");

    // Show default search results if hidden
    $('.search_result_div-default').removeClass("dsp-none").addClass("dsp-block");

    // Hide typing state search results
    $('.search_result_div-typing_state').addClass('dsp-none');

    // Hide search results state for popular searches
    $('.popular_searches_div-popular_searches .searchresultstate').removeClass("dsp-block").addClass("dsp-none");

    // Hide no results message if shown
    if ($('#header-search-evt').val().trim() === '') {
      $('.search_result_div-no_results').addClass('dsp-none').removeClass('dsp-block');
    } else {
      $('.search_result_div-no_results').removeClass('dsp-block').addClass('dsp-none');
    }
  }
}


// document.addEventListener('DOMContentLoaded', function () {
//   const askExpertSection = document.querySelector('.ask-expert-section');
//   const askExpertFormbg = document.querySelector('.askexpert-formbg');

//   if (askExpertSection && askExpertFormbg) {
//     askExpertSection.addEventListener('click', function () {
//       let productName = $('.prod-detail-leftupper .cmp-teaser__description h1').text();
//       getProductName(productName ? productName : '');
//       askExpertFormbg.style.display = 'flex';


//       document.querySelector("#nameinput").value = "";
//       document.querySelector("#mobileinput").value = "";
//       var errorTextElements = document.querySelectorAll(".askexpert-formsection .name-wrapper .error-txt");

//       // Loop through each selected element
//       errorTextElements.forEach(function (errorTxtElement) {
//         // Clear the value of each error text element
//         errorTxtElement.value = "";
//       });
//       // Select all elements with the class "name-input"
//       var nameInputs = document.querySelectorAll('.name-input');

//       // Loop through each selected element
//       nameInputs.forEach(function (nameInput) {
//         // Remove the ".error-active" class from each element
//         nameInput.classList.remove('error-active');
//       });

//       var iconElements = document.querySelectorAll(".askexpert-formsection .name-wrapper .right-icon-place");
//       iconElements.forEach(function (iconElement) {
//         iconElement.style.display = "none";
//       });

//       var spanElements = document.querySelectorAll('.askexpert-formsection .name-wrapper span');
//       spanElements.forEach(function (spanElement) {
//         spanElement.textContent = '';
//       });

//       var nameInputs = document.querySelectorAll('.name-input span');
//       nameInputs.forEach(function (nameInput) {
//         nameInput.setAttribute('class', '');
//       });



//     });
//   }
// });

function resetHam() {
  $('.more-submenu_list_toggle_evt').parent().removeClass('active');
  $('.more-submenu_list').addClass('dsp-none');
  $('.main-mobile_heading_evt').removeClass("active");
  $('.submenu-list-inner').removeClass("active");
  $('.menu-main_plans').addClass("dsp-none");
  $('.deskhumb-drop-suboption-div').addClass("dsp-none");
  $('.more-wrapper_list-div.mobile_menu_submenu-evt').addClass('dsp-none');
  $('.menu_plans-submenu-wrapper.mobile_menu_submenu-evt').addClass('dsp-none');
}
function resetlognoti() {
  document.querySelector('.dropdown_section .dropdown_container .login_dropdown').classList.remove("dsp-block");
  document.querySelector('.dropdown_section .dropdown_container .login_dropdown').classList.add("dsp-none");
  document.querySelector('.dropdown_section .dropdown_container').classList.remove('rotate_img')
  document.querySelector('.notificication_wrapper-evt').classList.add("dsp-none")
}


document.addEventListener('DOMContentLoaded', function () {
  const askExpertSections = document.querySelectorAll('.ask-expert-section');
  const askExpertFormbg = document.querySelector('.askexpert-formbg');

  if (askExpertFormbg) {
    askExpertSections.forEach(function (askExpertSection) {
      askExpertSection.addEventListener('click', function () {
        let productName = $('.prod-detail-leftupper .cmp-teaser__description h1').text();
        getProductName(productName ? productName : '');
        askExpertFormbg.style.display = 'flex';
        document.querySelector('body').style.overflow = 'hidden';

        document.querySelector("#nameinput").value = "";
        document.querySelector("#mobileinput").value = "";
        var errorTextElements = document.querySelectorAll(".askexpert-formsection .name-wrapper .error-txt");

        // Loop through each selected element
        errorTextElements.forEach(function (errorTxtElement) {
          // Clear the value of each error text element
          errorTxtElement.value = "";
        });
        // Select all elements with the class "name-input"
        var nameInputs = document.querySelectorAll('.name-input');

        // Loop through each selected element
        nameInputs.forEach(function (nameInput) {
          // Remove the ".error-active" class from each element
          nameInput.classList.remove('error-active');
        });

        var iconElements = document.querySelectorAll(".askexpert-formsection .name-wrapper .right-icon-place");
        iconElements.forEach(function (iconElement) {
          iconElement.style.display = "none";
        });

        var spanElements = document.querySelectorAll('.askexpert-formsection .name-wrapper span');
        spanElements.forEach(function (spanElement) {
          spanElement.textContent = '';
        });

        var nameInputs = document.querySelectorAll('.name-input span');
        nameInputs.forEach(function (nameInput) {
          nameInput.setAttribute('class', '');
        });
      });
    });
  }

  const notificationItems = document.querySelectorAll('.notificication_wrapper-notification_div');
  if (notificationItems && notificationItems.length > 0) {
    notificationItems.forEach(function (item) {
      item.addEventListener('click', function (e) {
        notificationItems.forEach(function (el) {
          el.classList.remove('active');
        });
        this.classList.add('active');
      });
    });
  }
});

// Add 'level-two' class to mobile-menu-container when clicking next-arrow in level-one-menu-list
document.addEventListener('DOMContentLoaded', function () {
  const nextArrows = document.querySelectorAll('.level-one-menu-list li .next-arrow');
  const mobileMenuContainer = document.querySelector('.mobile-menu-container');

  if (nextArrows.length > 0 && mobileMenuContainer) {
    nextArrows.forEach(function (arrow) {
      arrow.addEventListener('click', function (event) {
        mobileMenuContainer.classList.add('level-two');
        
        // Get text from closest .level-one-menu-list-item and set it to .next-level-menu .title
        const menuItem = event.target.closest('li').querySelector('.level-one-menu-list-item');
        const nextLevelTitle = document.querySelector('.next-level-menu .title');
        
        if (menuItem && nextLevelTitle) {
          nextLevelTitle.innerText = menuItem.textContent;
        }

        // Get closest li id and show/hide matching .level-two-faq
        const closestLi = event.target.closest('li');
        const liId = closestLi ? closestLi.getAttribute('id') : null;
        const allLevelTwoFaqs = document.querySelectorAll('.level-two-menu-list .level-two-faq');

        if (liId && allLevelTwoFaqs.length > 0) {
          allLevelTwoFaqs.forEach(function (faq) {
            if (faq.getAttribute('id') === liId) {
              faq.style.display = ''; // Show matching FAQ
            } else {
              faq.style.display = 'none'; // Hide non-matching FAQs
            }
          });
        }
      });
    });
  }

  // Close button - add dsp-none class to mobile_menu_container
  const closeBtns = document.querySelectorAll('.close-btn-mob');
  const mobileMenuContainerParent = document.querySelector('.mobile_menu_container');

  if (closeBtns.length > 0 && mobileMenuContainerParent) {
    closeBtns.forEach(function(closeBtn) {
      closeBtn.addEventListener('click', function (event) {
        mobileMenuContainerParent.classList.add('dsp-none');
        document.body.style.overflow = 'visible';
        closeAllFaqs();
        
        // If close button is inside next-level-menu, also remove level-two class
        if (closeBtn.closest('.next-level-menu') && mobileMenuContainer) {
          mobileMenuContainer.classList.remove('level-two');
        }
      });
    });
  }

  // Function to close all FAQs
  function closeAllFaqs() {
    const allFaqItems = document.querySelectorAll('.level-two-faq-item');
    allFaqItems.forEach(function(item) {
      const itemData = item.querySelector('.level-two-faq-data');
      const itemCloseIcon = item.querySelector('.close');
      const itemOpenIcon = item.querySelector('.open');
      
      if (itemData) {
        itemData.classList.add('dsp-none');
      }
      if (itemCloseIcon) {
        itemCloseIcon.classList.add('dsp-none');
      }
      if (itemOpenIcon) {
        itemOpenIcon.classList.remove('dsp-none');
      }
    });
  }

  // Back button - remove level-two class from mobile-menu-container
  const backBtn = document.querySelector('.back-btn');

  if (backBtn && mobileMenuContainer) {
    backBtn.addEventListener('click', function (event) {
      mobileMenuContainer.classList.remove('level-two');
      closeAllFaqs();
    });
  }

  // FAQ accordion functionality
  const faqTitles = document.querySelectorAll('.level-two-faq-title');

  if (faqTitles.length > 0) {
    faqTitles.forEach(function (title) {
      // Add click event to title container
      title.addEventListener('click', function (event) {
        // If clicking on an anchor tag, allow navigation without toggling FAQ
        if (event.target.tagName === 'A' || event.target.closest('a')) {
          return;
        }
        
        // Find the parent faq-item
        const faqItem = event.currentTarget.closest('.level-two-faq-item');
        
        if (faqItem) {
          // Find the data list and icons within this FAQ item
          const faqData = faqItem.querySelector('.level-two-faq-data');
          const closeIcon = faqItem.querySelector('.close');
          const openIcon = faqItem.querySelector('.open');
          
          // Check if current FAQ is already open
          const isCurrentlyOpen = !faqData.classList.contains('dsp-none');
          
          // Close all other FAQs
          const allFaqItems = document.querySelectorAll('.level-two-faq-item');
          allFaqItems.forEach(function(item) {
            if (item !== faqItem) {
              const itemData = item.querySelector('.level-two-faq-data');
              const itemCloseIcon = item.querySelector('.close');
              const itemOpenIcon = item.querySelector('.open');
              
              if (itemData) {
                itemData.classList.add('dsp-none');
              }
              if (itemCloseIcon) {
                itemCloseIcon.classList.add('dsp-none');
              }
              if (itemOpenIcon) {
                itemOpenIcon.classList.remove('dsp-none');
              }
            }
          });
          
          // Toggle the FAQ data visibility
          if (faqData && closeIcon && openIcon) {
            if (isCurrentlyOpen) {
              // Hide the FAQ data if it was already open
              faqData.classList.add('dsp-none');
              closeIcon.classList.add('dsp-none');
              openIcon.classList.remove('dsp-none');
            } else {
              // Show the FAQ data
              faqData.classList.remove('dsp-none');
              closeIcon.classList.remove('dsp-none');
              openIcon.classList.add('dsp-none');
            }
          }
        }
      });
    });
  }

  // Desktop header section navigation - Work with each section independently
  const desktopOpenStateHeaders = document.querySelectorAll('.desktop-open-state-header');
  
  desktopOpenStateHeaders.forEach(function(header) {
    const sectionOneItems = header.querySelectorAll('.desktop-header-section-one li');
    const sectionTwoUls = header.querySelectorAll('.desktop-header-section-two ul');
    
    // Check if section one has only one li, if so hide it and style section two
    const sectionOne = header.querySelector('.desktop-header-section-one');
    const sectionTwo = header.querySelector('.desktop-header-section-two');
    
    if (sectionOneItems.length === 1 && sectionOne && sectionTwo) {
      sectionOne.style.display = 'none';
      sectionTwo.style.borderRadius = '0 0px 20px 20px';
    }
    
    // Function to handle show more functionality
    function handleShowMore(ul) {
      // Check if parent hover-show-content has data-nav-checked="true"
      const hoverShowContent = header.closest('.hover-show-content');
      const isNavChecked = hoverShowContent && hoverShowContent.getAttribute('data-nav-checked') === 'true';
      
      // If nav-checked is true, skip more-items logic and show all items
      if (isNavChecked) {
        const allItems = ul.querySelectorAll('li:not(.more-items)');
        allItems.forEach(function(item) {
          item.style.display = '';
          item.classList.remove('hidden-item');
        });
        // Remove any existing more-items element
        const existingMoreItem = ul.querySelector('.more-items');
        if (existingMoreItem) {
          existingMoreItem.remove();
        }
        return; // Exit function early
      }
      
      const allItems = ul.querySelectorAll('li:not(.more-items)');
      const maxVisibleItems = 5;
      
      // Remove any existing more-items element
      const existingMoreItem = ul.querySelector('.more-items');
      if (existingMoreItem) {
        existingMoreItem.remove();
      }
      
      if (allItems.length > maxVisibleItems) {
        const remainingCount = allItems.length - maxVisibleItems;
        
        // Only show more-items if there are 2 or more items remaining
        if (remainingCount > 1) {
          // Hide items after the 5th
          allItems.forEach(function(item, index) {
            if (index >= maxVisibleItems) {
              item.style.display = 'none';
              item.classList.add('hidden-item');
            } else {
              item.style.display = '';
              item.classList.remove('hidden-item');
            }
          });
          
          // Create and append the more-items element
          const moreItem = document.createElement('div');
          moreItem.className = 'more-items';
          moreItem.textContent = '+' + remainingCount + ' more';
          moreItem.style.cursor = 'pointer';
          
          // Add click handler to show all items
          moreItem.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            allItems.forEach(function(item) {
              item.style.display = '';
              item.classList.remove('hidden-item');
            });
            moreItem.remove();
          });
          
          ul.appendChild(moreItem);
        } else {
          // If only 1 item remaining, just show all items
          allItems.forEach(function(item) {
            item.style.display = '';
            item.classList.remove('hidden-item');
          });
        }
      } else {
        // Show all items if less than or equal to 5
        allItems.forEach(function(item) {
          item.style.display = '';
          item.classList.remove('hidden-item');
        });
      }
    }
    
    // Set initial display state based on active class
    if (sectionOneItems.length > 0 && sectionTwoUls.length > 0) {
      sectionOneItems.forEach(function (li) {
        if (li.classList.contains('active')) {
          const activeId = li.getAttribute('id');

           // Check if this active nav item should hide section three initially
          const hideSectionThree = li.getAttribute('data-hide-section-three') === 'true';
          const sectionThree = header.querySelector('.desktop-header-section-three');
          const hoverShowContent = header.closest('.hover-show-content');
          const isLeveloneOneDrop = hoverShowContent && hoverShowContent.getAttribute('id') === 'levelone_1-drop';

          if (sectionThree) {
            if (hideSectionThree) {
              sectionThree.style.display = 'none';
              if (isLeveloneOneDrop) {
                // header.style.marginLeft = '8.5%';
                hoverShowContent.classList.add("adjust-hover-content");
              }
            } else {
              sectionThree.style.display = '';
              // header.style.marginLeft = '';
              hoverShowContent.classList.remove("adjust-hover-content");

            }
          }

          sectionTwoUls.forEach(function (ul) {
            if (ul.getAttribute('id') === activeId) {
              ul.style.display = '';
              handleShowMore(ul);
            } else {
              ul.style.display = 'none';
            }
          });
        }
      });
      
      // Add hover event listeners scoped to this header section
      sectionOneItems.forEach(function (item) {
        item.addEventListener('mouseenter', function (event) {
          event.preventDefault();
          
          // Remove active class from all li elements in THIS section only
          sectionOneItems.forEach(function (li) {
            li.classList.remove('active');
          });
          
          // Add active class to hovered li
          event.currentTarget.classList.add('active');
          
          // Get the id from the hovered li
          const liId = event.currentTarget.getAttribute('id');

              // Check if this nav item should hide section three
          const hideSectionThree = event.currentTarget.getAttribute('data-hide-section-three') === 'true';
          const sectionThree = header.querySelector('.desktop-header-section-three');
          const hoverShowContent = header.closest('.hover-show-content');
          const isLeveloneOneDrop = hoverShowContent && hoverShowContent.getAttribute('id') === 'levelone_1-drop';

          if (sectionThree) {
            if (hideSectionThree) {
              sectionThree.style.display = 'none';
              if (isLeveloneOneDrop) {
                // header.style.marginLeft = '8.5%';
                hoverShowContent.classList.add("adjust-hover-content");
              }
            } else {
              sectionThree.style.display = '';
              // header.style.marginLeft = '';
              hoverShowContent.classList.remove("adjust-hover-content");

            }
          }
          
          if (liId) {
            // Only affect ul elements in THIS section
            sectionTwoUls.forEach(function (ul) {
              if (ul.getAttribute('id') === liId) {
                // Show matching ul
                ul.style.display = '';
                handleShowMore(ul);
                
                // Remove active-item from all section two items first
                const allSectionTwoItems = header.querySelectorAll('.desktop-header-section-two li:not(.more-items)');
                allSectionTwoItems.forEach(function(item) {
                  item.classList.remove('active-item');
                });
                
                // Only process section-two li if section-one doesn't hide section-three
                if (!hideSectionThree) {
                  // Get first li of this ul
                  const firstLiInUl = ul.querySelector('li:not(.more-items)');
                  
                  // Check if first li has data-hide-section-three="true"
                  const firstLiHidesSection = firstLiInUl && firstLiInUl.getAttribute('data-hide-section-three') === 'true';
                  
                  const sectionThree = header.querySelector('.desktop-header-section-three');
                  const hoverShowContent = header.closest('.hover-show-content');
                  
                  // If first li hides section-three, hide it and add adjust class
                  if (firstLiHidesSection && sectionThree) {
                    sectionThree.style.display = 'none';
                    if (hoverShowContent) {
                      hoverShowContent.classList.add("adjust-hover-content");
                    }
                  } else if (firstLiInUl && sectionThree) {
                    // Only add active-item and show section-three if first li doesn't hide section
                    firstLiInUl.classList.add('active-item');
                    sectionThree.style.display = '';
                    if (hoverShowContent) {
                      hoverShowContent.classList.remove("adjust-hover-content");
                    }
                    
                    // Show corresponding section-three-container
                    const firstLiId = firstLiInUl.getAttribute('data-plan-id');
                    const sectionThreeContainers = header.querySelectorAll('.desktop-header-section-three .section-three-container, .desktop-header-section-three .section-three-container-new');
                    
                    if (firstLiId && sectionThreeContainers.length > 0) {
                      sectionThreeContainers.forEach(function (container) {
                        if (container.getAttribute('data-plan-id') === firstLiId) {
                          container.style.display = '';
                        } else {
                          container.style.display = 'none';
                        }
                      });
                    }
                  }
                }
              } else {
                // Hide non-matching uls
                ul.style.display = 'none';
              }
            });
          }
        });
      });
      
      // Handle section three show/hide on hover of section two li items
      const sectionThreeContainers = header.querySelectorAll('.desktop-header-section-three .section-three-container, .desktop-header-section-three .section-three-container-new');
      const sectionTwoItems = header.querySelectorAll('.desktop-header-section-two li');
      const sectionTwoContainer = header.querySelector('.desktop-header-section-two');
      
      if (sectionTwoItems.length > 0) {
        // Set active-item class on first li of first visible ul in section two
        const firstVisibleUl = header.querySelector('.desktop-header-section-two ul[style*="display: block"], .desktop-header-section-two ul:not([style*="display: none"])');
        var firstLi = null;
        
        if (firstVisibleUl) {
          firstLi = firstVisibleUl.querySelector('li');
        }
        
        // If no visible ul found, get first ul
        if (!firstLi) {
          const firstUl = header.querySelector('.desktop-header-section-two ul');
          if (firstUl) {
            firstLi = firstUl.querySelector('li');
          }
        }
        
        if (firstLi) {
          firstLi.classList.add('active-item');
          
          // Show section-three-container matching the first li's data-plan-id
          const firstLiId = firstLi.getAttribute('data-plan-id');
          if (firstLiId) {
            sectionThreeContainers.forEach(function (container) {
              if (container.getAttribute('data-plan-id') === firstLiId) {
                container.style.display = '';
              } else {
                container.style.display = 'none';
              }
            });
          }
        }


        
        sectionTwoItems.forEach(function (liItem) {
          liItem.addEventListener('mouseenter', function () {
            // Remove active-item from all li items
            sectionTwoItems.forEach(function (item) {
              item.classList.remove('active-item');
            });
            
            const sectionThree = header.querySelector('.desktop-header-section-three');
            const hoverShowContent = header.closest('.hover-show-content');
            
            // Check if this item hides section-three
            if(this.getAttribute('data-hide-section-three') === 'true'){
                // Don't add active-item class
                // Hide section-three
                if (sectionThree) {
                  sectionThree.style.display = 'none';
                }
                if (hoverShowContent) {
                  hoverShowContent.classList.add("adjust-hover-content");
                }
            } else {
                // Add active-item class to hovered item only if it doesn't hide section-three
                this.classList.add('active-item');
                
                const itemId = this.getAttribute('data-plan-id');
                
                if (itemId) {
                  sectionThreeContainers.forEach(function (container) {
                    if (container.getAttribute('data-plan-id') === itemId) {
                      container.style.display = '';
                    } else {
                      container.style.display = 'none';
                    }
                  });
                }
                
                if (sectionThree && sectionThreeContainers.length > 0) {
                  sectionThree.style.display = '';
                }
                if (hoverShowContent) {
                  hoverShowContent.classList.remove("adjust-hover-content");
                }
            }
          });
        });
        
        // When mouse leaves section two area, restore first li active state
        if (sectionTwoContainer) {
          sectionTwoContainer.addEventListener('mouseleave', function (e) {
            // Check if mouse is moving to section three
            const sectionThree = header.querySelector('.desktop-header-section-three');
            if (sectionThree && sectionThree.contains(e.relatedTarget)) {
              // Don't restore if moving to section three
              return;
            }
            
            // Remove active-item from all
            sectionTwoItems.forEach(function (item) {
              item.classList.remove('active-item');
            });
            
            // Add active-item back to first li
            if (firstLi) {
              firstLi.classList.add('active-item');
              
              const firstLiId = firstLi.getAttribute('data-plan-id');
              if (firstLiId) {
                sectionThreeContainers.forEach(function (container) {
                  if (container.getAttribute('data-plan-id') === firstLiId) {
                    container.style.display = '';
                  } else {
                    container.style.display = 'none';
                  }
                });
              }
            }
          });
        }
      }
    }
  });
});