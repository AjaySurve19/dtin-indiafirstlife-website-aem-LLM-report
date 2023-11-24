var dropdown = document.querySelectorAll(".dropdown_wrap");
if (dropdown.length > 0) {
  dropdown.forEach(function (element) {
    element.addEventListener('click', function (event) {
      var selectContainer = event.target.nextElementSibling;
      if(selectContainer){
        if(selectContainer.classList.contains("dsp-block")){
          selectContainer.classList.add("dsp-none");
          selectContainer.classList.remove("dsp-block");
        }else{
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