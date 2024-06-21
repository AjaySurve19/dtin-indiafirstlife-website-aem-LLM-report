import { inputfieldInteraction } from '../../../analytics/js/data-layer';
import { ctaInteraction } from '../../../analytics/js/data-layer';
import { branchLocator } from '../../../analytics/js/data-layer';

//Branch Locator Dropdown Analytics Start

export function branchLocatorAnalyticsDropdown(e){
    var fieldName = e.id;
    var componentName = e.closest(".bl-dropdown").querySelector(".select-location").innerText.trim();
    var productId='';
    inputfieldInteraction(fieldName,componentName,productId);
}

//Branch Locator Dropdown Analytics End

//Branch Locator Analytics Start

export function branchLocatorAnalytics(e){
    var state=e.currentTarget.closest(".dropdown_container").previousElementSibling.querySelector(".selectedText").innerText.trim();
    var city=e.target.innerText.trim();
    var productId='';
    branchLocator(state,city,productId);
}

//Branch Locator Analytics End

//Branch Locator Card Analytics Start

export function branchLocatorCardAnalytics(e,forwardBtn){
    if(forwardBtn){
        var ctaText="forward icon";
    }
    else{
        var ctaText=e.currentTarget.innerText.trim();
    }
    var ctaTitle=e.currentTarget.closest(".inside-card").querySelector(".para").innerText.trim();
    if(forwardBtn){
        var componentName="find the indiafirst life";
    }
    else{
        var componentName='closest branch';
    }
    var applicationId='';
    var productId='';
    ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId);
}

//Branch Locator Card Analytics End

//Branch Locator Locate Me Button Analytics Start

// try{
//     var branchLocatorLocateMe=document.querySelector(".branch-locator .bldropdown-title .bl-dropdown .input-dropdown .locateme");
//     branchLocatorLocateMe.addEventListener( "click" , function(e){
//         var ctaText=e.currentTarget.innerText.trim();
//         var ctaTitle=e.currentTarget.closest(".bl-dropdown").querySelector(".select-location").innerText.trim();
//         var componentName="branch locator";
//         var applicationId="";
//         var productId="";
//         ctaInteraction(ctaText,ctaTitle,componentName,applicationId,productId);
//     });
// }catch(e){
//     console.log(e);
// }

//Branch Locator Locate Me Button Analytics End