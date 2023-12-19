import { selectLanguage } from '../../../analytics/js/data-layer';
import { loginlogoutSelect } from '../../../analytics/js/data-layer';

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
        } else {
          selectContainer.classList.add("dsp-block");
          selectContainer.classList.remove("dsp-none");
          event.target.closest(".dropdown_container").classList.add("rotate_img");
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
      try{
        if(event.currentTarget.classList.contains("dropdown-content")){
          if(event.currentTarget.querySelector(".active")){
            event.currentTarget.querySelector(".active").classList.remove("active");
          }
          if(event.target.tagName == 'LI'){
            event.target.classList.add("active");
          }
          else{
            event.target.parentElement.classList.add("active");
          }
        }
      }catch(error){
        console.log(error);
      }
      /* Analytics Call Start */
      if(event.target.closest(".lang_dropdown")){
        selectLanguage(selectedDropdown,"header","");
      }
      if(event.target.closest(".login_dropdown")){
        loginlogoutSelect(selectedDropdown,"header","");
      }
      /* Analytics Call End */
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

function closeDropdown() {
  document.querySelectorAll('.dropdown-content').forEach(function (dropdownContent) {
    dropdownContent.classList.remove("dsp-block");
    dropdownContent.classList.add("dsp-none");
    dropdownContent.closest(".dropdown_container").classList.remove("rotate_img");
  });
}