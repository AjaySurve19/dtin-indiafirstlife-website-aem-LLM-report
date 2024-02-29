import { callGetSearchApiCallBlogs } from './api';
import { getAllCardDetails } from './biz';

var imgElement = document.querySelector('.right-icon-place');
var emailElements = document.querySelector(".learn-bannersearch-input");


if (emailElements) { // Check if the element is found
  emailElements.addEventListener("input", function (event) {
    // Check if the input has a value
    if (emailElements.value.trim() !== '') {
      imgElement.style.display = 'block'; // Display the cross image

    } else {
      imgElement.style.display = 'none';  // Hide the cross image
    }
  });
}


if (imgElement != null) {
  imgElement.addEventListener('click', function (event) {
    // Clear the input value
    imgElement.style.display = 'none';
    if (document.querySelector('.learn-bannersearch-input') != null) {

      document.querySelector('.learn-bannersearch-input').value = "";
    }
  });
}

$(document).ready(function () {

  callGetSearchApiCallBlogs().then(function (res) {
    // console.log(res)
    let dataDetails = res?.details;
    $('.learnoview-bannerbtn').on('click', function () {
      let inputValue = $(this).prev().find('.learn-bannersearch-input').val();
      getAllCardDetails(dataDetails, inputValue);
    })
  })
    .catch(function (error) {
      console.error(error);
    });

})
