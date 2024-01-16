import { trackclaimContinue } from '../../../analytics/js/data-layer';

//Download Claim Banner Continue Button Analytics Start

export function claimContinueButtonAnalytics() {
    var lifeassuredType = document.querySelector(".life-assured .dropdown_wrap p").getAttribute("data-claimtype");
    var masterpolicyNo = document.getElementById("masterpolicynumber").value;
    var trackBasis = document.querySelector(".track-basis .dropdown_wrap p").getAttribute("data-registerdatatype");
    var trackbasisNo = document.querySelector(".claim-banner-form__main-container #something").value;
    var dob = document.querySelector("#dobInput").value.replaceAll("/","-");
    var componentName = "claim banner form";
    var productId='';
    trackclaimContinue(lifeassuredType,masterpolicyNo, trackBasis, trackbasisNo,dob,componentName,productId);
}

//Download Claim Banner Continue Button Analytics End