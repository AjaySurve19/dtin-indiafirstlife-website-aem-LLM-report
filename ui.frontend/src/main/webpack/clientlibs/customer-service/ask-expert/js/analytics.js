import { inputfieldInteraction } from "../../../analytics/js/data-layer";
import { askanexpertctaClick } from "../../../analytics/js/data-layer";

// Ask Expert Gender Buttons Analytics Start

try{
    var askExpertGenderButtons = document.querySelectorAll('.ask-expert #myForm .form-inputs .gender-opt .gender div');
    askExpertGenderButtons.forEach(function(element){
        element.addEventListener('click', function(e){
            if(e.currentTarget.closest(".gender-opt")){
                    var fieldName = e.currentTarget.closest(".gender-opt").querySelector("label").innerText.trim();
                    var componentName = "ask an expert";
                    var productId='';
                    inputfieldInteraction(fieldName,componentName,productId);
                }
            });
    });
}catch(error){
    console.error('Element not found', error);
}
// Ask Expert Gender Buttons Analytics End

// Ask Expert Textfields Analytics Start

try{
    var askExpertGenderButtons = document.querySelectorAll('.ask-expert #myForm .form-inputs .cust-name-contact input');
    askExpertGenderButtons.forEach(function(element){
        element.addEventListener('focusout', function(e){
            var fieldName = e.currentTarget.previousElementSibling.innerText.trim();
            var componentName = "ask an expert";
            var productId='';
            inputfieldInteraction(fieldName,componentName,productId);
        });
    });
}catch(error){
    console.error('Element not found', error);
}
// Ask Expert Textfields Analytics End

// Ask Expert Submit Buttons Analytics Start

try{
    var askExpertSubmitButtons = document.querySelectorAll('.ask-expert #myForm .action-container button');
    askExpertSubmitButtons.forEach(function(element){
        element.addEventListener('click', function(e){
            if(e.currentTarget.closest("form")){
                var ctaText = e.currentTarget.innerText.trim();
                var mobileNo = e.currentTarget.closest("form").querySelector(".form-inputs #contact").value;
                var gender = e.currentTarget.closest("form").querySelector(".form-inputs .gender-opt .gender .selected").innerText.trim();
                var applicationId = '';
                var productId='';
                var componentName="ask expert branch locator";
                askanexpertctaClick(ctaText,mobileNo,gender,applicationId,productId,componentName);
            }
        });
    });
}catch(error){
    console.error('Element not found', error);
}
// Ask Expert Submit Buttons Analytics End