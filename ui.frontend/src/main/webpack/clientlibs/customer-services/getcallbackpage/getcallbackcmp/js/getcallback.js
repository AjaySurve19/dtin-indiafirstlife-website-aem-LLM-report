

var imgElement = document.querySelector('.right-icon-place');

imgElement.addEventListener('click', function (event) {
  // Clear the input value
  imgElement.style.display = 'none';

  var triggerthis = imgElement.getAttribute('data-id');
  document.getElementById(triggerthis).value = '';
});


// Get all elements with the class "policy-email"
var emailElements = document.querySelectorAll(".policy-email");

// Iterate through the NodeList and add the input event listener to each element
emailElements.forEach(function (emailElement) {
  emailElement.addEventListener("input", function (event) {
    // Check if the input has a value
    if (emailElement.value.trim() !== '') {
      imgElement.style.display = 'block'; // Display the cross image
      var eventId = event.target.getAttribute('id');
      imgElement.setAttribute('data-id', eventId);
    } else {
      imgElement.style.display = 'none';  // Hide the cross image
    }
  });
});


//tab-functionality


document.addEventListener('DOMContentLoaded', function () {
  var getCallTabs = document.querySelectorAll('.getcalltab');
  getCallTabs.forEach(function (tab) {
    tab.addEventListener('click', function (event) {

      //remove the active from others
      var getcalltabs = document.querySelectorAll('.getcalltab');
      getcalltabs.forEach(function (col) {
        col.style.backgroundColor = "transparent";
      });
      var dataClass = event.target.getAttribute('data-class');
      event.target.style.backgroundColor = "#E4F5FC";

      //we need to find data-class according to our dataClass
      var csAllTabs = document.querySelectorAll('.cs-tabs-none');
      csAllTabs.forEach(function (col) {
        col.classList.add('dsp-none');

      });
      var collector = document.querySelectorAll('.' + dataClass);
      collector.forEach(function (col) {
        col.classList.remove('dsp-none');

      });

    });
  });
});




