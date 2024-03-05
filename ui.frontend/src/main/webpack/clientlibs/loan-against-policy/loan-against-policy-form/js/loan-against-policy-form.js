import { isFormValid } from '../../../navigationifl/header/js/validation'
import {callTokenizationLoanAgainstPolicyApi} from './api'

document.addEventListener('DOMContentLoaded', function () {
    crossIconFunctionalityEvents();
    dobCalenderInitialization();
    showHideDetailsOfForm();

  });

// cross functionality

/* Input cross icon funtionality */
function crossIconFunctionalityEvents(){
    var crossIcons = document.querySelectorAll('.left_side_wrapper .cross-icon');
    var inputFields = document.querySelectorAll('.left_side_wrapper .input-field-wrapper input');
  
    if(crossIcons.length > 0){
      crossIcons.forEach(function (eachCross) {
        eachCross.addEventListener('click', function (event) {
          var inputWrapper = event.target.closest('.input-field-wrapper');
          inputWrapper.querySelector('input').value = '';
          inputWrapper.querySelector('input').classList.remove('error-active');
          inputWrapper.querySelector('.error-txt').innerText = '';
          eachCross.style.display = "none";
  
          if(apiError.textContent != ''){
            apiError.textContent = '';
            apiError.style.display = 'none';
          }
          
        });
      });
    }
    
    if(inputFields.length > 0){
      inputFields.forEach(function (eachInput) {
        eachInput.addEventListener('input', function (event) {
          var crossIcon = event.target.closest('.input-field-wrapper').querySelector('.cross-icon'); 
          if(crossIcon){
            if (event.target.value.trim() !== '') {      /* Check if the input has a value */
              crossIcon.style.display = 'block';  /* Display the cross image */
            } else {
              crossIcon.style.display = 'none';  /* Hide the cross image if input is empty */
            }
          }       
        });
      });
    } 
  
  }

/* DOB calender Initialization */
function dobCalenderInitialization() {
    var currentDate = new Date();
    if (document.querySelector("#cal-inp")) {
      var airDatepicker = new AirDatepicker("#cal-inp", {
        position: function ({ $datepicker, $target, $pointer, done }) {
          let popper = Popper.createPopper($target, $datepicker, {
            placement: "bottom",
            modifiers: [
              {
                name: "flip",
                options: {
                  padding: {
                    top: 10,
                  },
                  "z-index": 200,
                },
              },
              {
                name: "offset",
                options: {
                  offset: [0, 10],
                },
              },
              {
                name: "arrow",
                options: {
                  element: $pointer,
                },
              },
            ],
          });
  
          return function completeHide() {
            popper.destroy();
            done();
          };
        },
        onSelect: function ({ date, formattedDate, datepicker }) {
          var calendarInput = document.querySelector(".calender-wrapper input");
          if (calendarInput.classList.contains("error-active")) {
            calendarInput.classList.remove("error-active");
            document.querySelector(".calender-wrapper span").innerHTML = "";
          }
        },
        autoClose: true,
         /* buttons: ['today', 'clear'], */
        locale: {
          days: [
            "Sunday",
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          daysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          daysMin: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
          months: [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December",
          ],
          monthsShort: [
            "Jan",
            "Feb",
            "Mar",
            "Apr",
            "May",
            "Jun",
            "Jul",
            "Aug",
            "Sep",
            "Oct",
            "Nov",
            "Dec",
          ],
          dateFormat: "dd/MM/yyyy",
          timeFormat: "hh:mm aa",
          firstDay: 0,
        },
        maxDate: currentDate,
      });
  
      airDatepicker.init();
    }
  }

// to show and hide the form details on click of login Button and cancel button 
 function showHideDetailsOfForm() {
    let logInBtn = document.querySelector(".login-buttn");
    let formDetails = document.querySelector(".loan-policy-data-cont");
    let cancelBtn= document.querySelector(".cancel-buttn");
    let formWithLoginButton =document.querySelector(".loan-against-policy-cont");

    logInBtn.addEventListener('click',function(){
        var form = $(".left_side_inputs");
        var formvaldation = isFormValid(form);
        if(formvaldation){
            
            callTokenizationLoanAgainstPolicyApi();
        }
    });
    cancelBtn.addEventListener('click',function(){
        formDetails.style.display = "none";
        formWithLoginButton.style.display ="block";
    });
 }
