
//email input validation
var inputElement = document.getElementById('myInput');
var imgElement = document.querySelector('.right-icon-place');

imgElement.addEventListener('click', function () {
  // Clear the input value
  imgElement.style.display = 'none';
  inputElement.value = '';


});

document.querySelector(".policy-email").addEventListener("input", function () {
  // Check if the input has a value
  if (inputElement.value.trim() !== '') {
    imgElement.style.display = 'block'; // Display the cross image
  } else {
    imgElement.style.display = 'none';  // Hide the cross image
  }
});


//tab-functionality


document.addEventListener('DOMContentLoaded', function () {
  var getCallTabs = document.querySelectorAll('.getcalltab');
  getCallTabs.forEach(function (tab) {
    tab.addEventListener('click', function (event) {
     
      var dataClass = event.target.getAttribute('data-class');
      
      //we need to find data-class according to our dataClass
      var csAllTabs = document.querySelectorAll('.cs-tabs-none');
      csAllTabs.forEach(function (col) {
        col.classList.add('dsp-none');

      });
      var collector = document.querySelectorAll('.' + dataClass);
      collector.forEach(function (col) {
        col.classList.remove('dsp-none');
        col.classList.style.backgroundColor = "#E4F5FC";
      });

    });
  });
});




