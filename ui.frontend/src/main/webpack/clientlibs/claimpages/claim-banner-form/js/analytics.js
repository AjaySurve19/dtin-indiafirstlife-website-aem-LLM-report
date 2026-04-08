import { inputfieldInteraction } from '../../../analytics/js/data-layer';

//Download Claim Banner Dropdown Analytics Start

try{
    var claimBannerFormDropDown = document.querySelectorAll('.claim-banner-form .claim-banner-form__main-container .input_wrapper .dropdown_container .dropdown-content li');
    claimBannerFormDropDown.forEach(function(element){
        element.addEventListener('click', function(e){
            if(e.currentTarget.closest(".input_wrapper")){
                var fieldName = e.currentTarget.closest(".input_wrapper").querySelector(".input_label").innerText.trim();
                var componentName = "claim banner form";
                var productId='';
                inputfieldInteraction(fieldName,componentName,productId);
            }
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Download Claim Banner Dropdown Analytics End

//Download Claim Banner InputField Analytics Start

try{
    var claimBannerFormInputFields = document.querySelectorAll('.claim-banner-form .claim-banner-form__main-container .input_wrapper .input-field');
    claimBannerFormInputFields.forEach(function(element){
        element.addEventListener('focusout', function(e){
            if(e.target.value != '' && e.currentTarget.closest(".input_wrapper")){
                var fieldName = e.currentTarget.closest(".input_wrapper").querySelector(".input_label").innerText.trim();
                var componentName = "claim banner form";
                var productId='';
                inputfieldInteraction(fieldName,componentName,productId);
            }
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Download Claim Banner InputField Analytics End
