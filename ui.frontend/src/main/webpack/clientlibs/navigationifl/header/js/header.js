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
          closeDropdown();
        } else {
          selectContainer.classList.add("dsp-block");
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
});

function closeDropdown(selectContainer) {
  document.querySelectorAll('.dropdown-content').forEach(function (dropdownContent) {
    if (dropdownContent != selectContainer) {
      dropdownContent.classList.remove("dsp-block");
      dropdownContent.classList.add("dsp-none");
      dropdownContent.closest(".dropdown_container").classList.remove("rotate_img");
    }
  });
}

// Header
$('.submenu-list-evt').on('click', function () {
  $(this).toggleClass('active').next('.deskhumb-drop-suboption-div').toggleClass('dsp-none');
})

$('.login-customer-evt').on('click', function (e) {
  e.stopPropagation();
  $(this).toggleClass('open');
  $('.login-customer-submenu-evt').toggleClass('dsp-none');
})

$('.login-dropdwn-evt li').on('click', function (e) {
  e.stopPropagation();
})

$('.toggle-mob-menu-evt').on('click', function () {
  $('.mobile_menu_container').removeClass('dsp-none');
  $('.sticky-nav-footer-container').addClass('dsp-none');
})

$('.mobile-menu-close-evt').on('click', function () {
  $('.mobile_menu_container').addClass('dsp-none');
  $('.sticky-nav-footer-container').removeClass('dsp-none');
})

$('.mobile-menu-back-evt').on('click', function () {
  $(this).parents('.mobile_menu_submenu-evt').addClass('dsp-none');
})

$('.mobile_menu_submenu-toggle-evt').on('click', function () {
  $(this).next('.mobile_menu_submenu-evt').toggleClass('dsp-none');
})