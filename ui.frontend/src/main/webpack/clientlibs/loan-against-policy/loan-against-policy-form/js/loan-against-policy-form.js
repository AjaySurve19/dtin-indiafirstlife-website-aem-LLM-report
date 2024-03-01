import { isFormValid } from '../../../navigationifl/header/js/validation'
import {callTokenizationLoanAgainstPolicyApi} from './api'

document.addEventListener('DOMContentLoaded', function () {
    crossIconFunctionalityEvents();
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
