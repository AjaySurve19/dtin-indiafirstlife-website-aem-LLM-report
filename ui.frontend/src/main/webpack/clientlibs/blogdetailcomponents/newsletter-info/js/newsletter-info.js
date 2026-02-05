import { isFormValid } from "../../../navigationifl/header/js/validation";
import { newsletterSubClick } from "../js/analytics";
var subscribebtn=document.querySelector('.subscribe-btn')
$(".subscribe-btn").click(function (event) {
    var form = $(this).parent();

    var formvaldation = isFormValid(form);
    if (formvaldation) {
        newsletterSubClick(event);
     var getspan=  document.querySelector('.newsletter-head  .validatespan');
     getspan.innerHTML="Subscribed"
       



    }
    else{
        var getspan=  document.querySelector('.newsletter-head .validatespan');
        getspan.innerHTML="";
    }
   

});
document.addEventListener('keydown', function () {
    var getSpan = document.querySelector('.newsletter-head .validatespan');
    if (getSpan) {
        getSpan.innerHTML = "";
    }
});
// Click on cross icon to remove content
var rightIconPlace = document.querySelector('.right-icon-place');

const searchInput = document.querySelector('.emailid-input');
const imgElement = document.querySelector('.right-icon-place');

rightIconPlace?.addEventListener('click', function() {
    // Hide the cross icon
    if(document.querySelector('.right-icon-place')!='')
    
    {  
          rightIconPlace.style.display = 'none';
        
    }

    // Clear the content of the span element
    var getSpan = document.querySelector('.newsletter-head .validatespan');
    if (getSpan) {
        getSpan.innerHTML = '';
    }

    // Clear the content of the email input field
    var emailInput = document.querySelector('.emailid-input');
    if (emailInput) {
        emailInput.value = '';
    }
});


// Check if the email input exists
if (searchInput) {
    // Add an input event listener to the email input
    searchInput.addEventListener("input", function (event) {
        // Check if the input has a value
        if (searchInput.value.trim() !== '') {
            imgElement.style.display = 'block'; // Display the cross image
        } else {
            imgElement.style.display = 'none'; // Hide the cross image if no input
        }
    });
}

