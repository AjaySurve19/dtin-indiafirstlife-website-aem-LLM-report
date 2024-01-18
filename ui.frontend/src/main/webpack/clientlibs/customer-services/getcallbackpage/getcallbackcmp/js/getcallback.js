import { isFormValid } from "../../../../navigationifl/header/js/validation";
import { callTokenizationGetCustomerDetails , callTokenizationCreateCaseApi } from "../js/api"

var imgElement = document.querySelector('.right-icon-place');

if (imgElement != null) {
  imgElement.addEventListener('click', function (event) {
    // Clear the input value
    imgElement.style.display = 'none';

    var triggerthis = imgElement.getAttribute('data-id');
    document.getElementById(triggerthis).value = '';
  });
}

// Get all elements with the class "policy-email"
var emailElements = document.querySelectorAll(".policy-email");
if (emailElements.length > 0) {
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
}

document.addEventListener('DOMContentLoaded', function () {
    tabFunctionality();
    policyEmailKeydownEvent();
    fetchDetailsClick();
    calenderInitializationExistingUser();
    getCallBackClickExistingUser();
    bookSlot();
});

//tab-functionality
function tabFunctionality(){
  var getCallTabs = document.querySelectorAll('.getcalltab');
  getCallTabs.forEach(function (tab) {
    tab.addEventListener('click', function (event) {

      //remove span value from inactive tabs
      var removespanvalue =document.querySelector('.error-txt');
      removespanvalue.innerHTML='';

      //remove input value form inactive tabs
      var removeinputvalue = document.querySelector('.policy-email');
      removeinputvalue.value='';

      //remove error class from inputs
      removeinputvalue.classList.remove('error-active');

      //remove input cross icon 
      var removecrossicon =document.querySelector('.right-icon-place');
      removecrossicon.style.display="none";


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

      if (document.querySelector(".hidden-block").style.display == "block") {
        document.querySelector(".hidden-block").style.display = "none";
      }
    });
  });
}

function policyEmailKeydownEvent(){
  // Assuming you want to capture the Backspace key press within a specific element with class "my-input"
  document.querySelector('.policy-email').addEventListener('keydown', function (e) {
    // Check if the key pressed is the Backspace key (key code 8)
    if (e.which === 8) {
      // Your code to handle Backspace key press
      // console.log('Backspace key pressed!');
      document.querySelector(".hidden-block").style.display = "none";
      var fetchbutton = document.querySelector('.fetch-details-btn');
      fetchbutton.style.backgroundColor = '#19417A';
    }
  });
}

function fetchDetailsClick(){
  document.getElementById("fetchdetails-btn").addEventListener('click', function (event) {
    var fetchbtn = document.querySelector('.fetch-details-btn');
    fetchbtn.style.backgroundColor = '#DEDCDD';
  
    // Activate only the first radio button and uncheck others in the same group
    var radioButtons = document.querySelectorAll('[name="choice1"]');
    radioButtons[0].checked = true;
  
    for (var i = 1; i < radioButtons.length; i++) {
      radioButtons[i].checked = false;
    }
  
    var form = $(this).parent();
    //console.log(form)
    // var formvaldation = isFormValid(form);
    // Find parent
    var mainparent = this.closest(".getcallback-container");
  
    // Find inputs that are not hidden
    var visibleInput = mainparent.querySelectorAll(".email-bdate-btn-wrapper .input_wrapper .policy-email:not(.dsp-none)");
    console.log(visibleInput);
  
    var formvalidation = isFormValid(form);
  
    if (formvalidation) {
      callTokenizationGetCustomerDetails();
    } else {
      form.querySelectorAll(".email-date-wrapper input").forEach(function (input) {
        if (input.classList.contains("dsp-none") && input.classList.contains("error-active")) {
          input.classList.remove("error-active");
        } else {
          input.classList.add("error-active");
        }
      });
      document.querySelector(".hidden-block").style.display = "none";
    }
  });
}

// calender
function calenderInitializationExistingUser(){
  var currentDate = new Date();
  var airDatepicker = new AirDatepicker('#cal-inp', {
    position({ $datepicker, $target, $pointer, done }) {
      let popper = Popper.createPopper($target, $datepicker, {
        placement: 'bottom',
        modifiers: [
          {
            name: 'flip',
            options: {
              // fallbackPlacements: ['top', 'bottom'],
              padding: {
                top: 10
              },
              'z-index': 200
            }
          },
          {
            name: 'offset',
            options: {
              offset: [0, 10]
            }
          },
          {
            name: 'arrow',
            options: {
              element: $pointer
            }
          }
        ]
      })


      return function completeHide() {
        popper.destroy();
        done();
      }
    },
    autoClose: true,
    // buttons: ['today', 'clear'],
    locale: {
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      daysMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      // today: 'Today',
      // clear: 'Clear',
      dateFormat: 'dd/MM/yyyy',
      timeFormat: 'hh:mm aa',
      firstDay: 0
    },
    maxDate: currentDate,
  });
  airDatepicker.init();

}


//get a call back btn popup
function getCallBackClickExistingUser(){
  const getcallBtn = document.getElementById('getcallbtn');
  const closeThankYouBtn = document.querySelectorAll('.cross-img-popup');
  const thankYouPopup = document.querySelector('.popup-thankyou');

  getcallBtn.addEventListener('click', function (event) {
    event.preventDefault();
    callTokenizationCreateCaseApi();
    //openThankYouPopup();
  });

  closeThankYouBtn.forEach(function (btn) {
    btn.addEventListener('click', function () {
      thankYouPopup.style.display = 'none';
      document.body.style.overflow = 'auto';
    });
  });
}

export function openThankYouPopup(){
  const thankYouPopup = document.querySelector('.popup-thankyou');
  thankYouPopup.style.display = 'block';
  document.body.style.overflow = 'hidden';
}


// book slot btn
function bookSlot(){
  const popup = document.getElementById('askopenpopup');
  const closeBtn = document.getElementById('askclosepopup');
  const timeSlotBtn = document.querySelector('#bookslotbtn');
  
  timeSlotBtn.addEventListener('click', function (event) {
    event.preventDefault(); // Prevent the default form submission behavior
    var form = $(event.target).closest('.getcallback-tab-section');
  
    var formValidation = isFormValid(form);
    if (formValidation) {
      popup.style.display = 'block';
      document.body.style.overflow = 'hidden'
    } // Disable scrolling
  });
  
  closeBtn.addEventListener('click', function () {
    popup.style.display = 'none';
    document.body.style.overflow = 'auto'; // Enable scrolling
  });
  
  popup.addEventListener('click', function (event) {
    if (event.target === popup) {
      popup.style.display = 'none';
      document.body.style.overflow = 'auto'; // Enable scrolling
    }
  });
}




