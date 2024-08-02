import { downloadDocument, cffdownloadDocument, cprdownloadDocument, vippolicyacdownloadDocument } from "./../../analytics/js/data-layer";
import { filterAppy } from "./../../analytics/js/data-layer";

//Download PDF Analytics Start

export function downloadPdfAnalytics(e,path){
    if(e.currentTarget.closest(".investor-relation-row.investor-relation-column")){
        var documentTitle = e.currentTarget.innerText.trim();
        var selectedYear = e.currentTarget.closest(".invester-relation").querySelector(".financial-year [data-dropdown-key=\"parent_folder_name\"] .dropdown_cont .dropdown_wep .selectedTex") ? e.currentTarget.closest(".invester-relation").querySelector(".financial-year [data-dropdown-key=\"parent_folder_name\"] .dropdown_cont .dropdown_wep .selectedTex").innerText.trim() : "";
        var selectedMonth = e.currentTarget.closest(".invester-relation").querySelector(".financial-year [data-dropdown-key=\"currentfolder_name\"] .dropdown_cont .dropdown_wep .selectedTex") ? e.currentTarget.closest(".invester-relation").querySelector(".financial-year [data-dropdown-key=\"currentfolder_name\"] .dropdown_cont .dropdown_wep .selectedTex").innerText.trim() : "";
        var componentName = window.location.href.split("/").pop().split(".")[0].split("#")[0];
        if(e.currentTarget.closest(".investment-tab-container")){
            componentName = "funds and nav";
        }
        var productId='';
        console.log(path);
        if(Array.from(path.split("/")).includes("composite-fund-factsheet")){
            cffdownloadDocument(documentTitle,selectedMonth,selectedYear,componentName,productId);
        }
        else if(Array.from(path.split("/")).includes("all-product-related-documents"))
        {
            cprdownloadDocument(documentTitle,selectedMonth,selectedYear,componentName,productId)
        }
        else{
            downloadDocument(documentTitle,selectedMonth,selectedYear,componentName,productId);
        }
    }
    else{
        var documentTitle = e.currentTarget.innerText.trim();
        var selectedMonth = "";
        var selectedYear = e.currentTarget.closest(".invester-relation").querySelector(".financial-year [data-dropdown-key=\"currentfolder_name\"] .dropdown_cont .dropdown_wep .selectedTex").innerText.trim();
        var componentName = window.location.href.split("/").pop().split(".")[0];
        if(e.currentTarget.closest(".investment-tab-container")){
            componentName = "funds and nav";
        }
        var productId='';
        downloadDocument(documentTitle,selectedMonth,selectedYear,componentName,productId);
        if(Array.from(path.split("/")).includes("composite-fund-factsheet")){
            cffdownloadDocument(documentTitle,selectedMonth,selectedYear,componentName,productId);
        }
    }
}

//Download PDF Analytics End

//Download PDF Dropdown filter Analytics Start

export function downloadPdfFilterAnalytics(e){
        var filterValue = e.currentTarget.querySelector(".active").innerText.trim();
        var ctaTitle = e.currentTarget.closest(".medi-addr").querySelector(".add-label").innerText.trim();
        var componentName = "download section";
        if(e.currentTarget.closest(".investment-tab-container")){
            componentName = e.currentTarget.closest(".investment-tab-container").querySelector(".sms-service-tabs").firstElementChild.querySelector(".cmp-tabs__tab--active").textContent.trim();
        }
        var productId='';
        filterAppy(filterValue,ctaTitle,componentName,productId);
}

//Download PDF Dropdown filter Analytics End