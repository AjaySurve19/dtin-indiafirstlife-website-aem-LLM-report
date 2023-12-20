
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





