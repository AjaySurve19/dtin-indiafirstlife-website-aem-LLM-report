var header = document.querySelector('.header_container');

window.onscroll = function () {
  if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
    header.classList.add('header_fixed');
    header.classList.remove('header_relative');
  } else {
    header.classList.add('header_relative');
    header.classList.remove('header_fixed');
  }
};

var dropdown = document.querySelectorAll(".dropdown_container");
if (dropdown.length > 0) {
  dropdown.forEach(function (element) {
    element.addEventListener('click', function (event) {
      var selectContainer = event.target.querySelector('.dropdown-content')
      selectContainer = selectContainer != null ?  selectContainer : event.target.nextElementSibling;
      if (selectContainer) {
        if (selectContainer.classList.contains("dsp-block")) {
          selectContainer.classList.add("dsp-none");
          selectContainer.classList.remove("dsp-block");
        } else {
          selectContainer.classList.add("dsp-block");
          selectContainer.classList.remove("dsp-none");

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
      // event handler code
      selectedText.previousElementSibling.textContent = event.target.textContent;
      event.target.parentNode.classList.remove("dsp-block");
      event.target.parentNode.classList.add("dsp-none");
      // Optionally, you can also get the selected value
      var selectedValue = event.target.getAttribute('data-value');
      console.log('Selected Value:', selectedValue);
    });
  });
}

// Close dropdown when clicking outside of it
document.addEventListener('click', function (event) {
  if (!event.target.closest('.dropdown_container')) {
    document.querySelectorAll('.dropdown-content').forEach(function (dropdownContent) {
      dropdownContent.classList.remove("dsp-block");
      dropdownContent.classList.add("dsp-none");
    });
  }
});