import { filterAppy,downloadDocument, vippolicyacdownloadDocument } from "../../../analytics/js/data-layer";

// policy Download dropdown Analytics Start

var policyDownloadDropdown = document.querySelectorAll(".policy-account-download .fund-factsheet .fp-Input .funds-drp .dropdown_container .dropdown_wrap .dropdown-content li");
policyDownloadDropdown.forEach(function(element){
    element.addEventListener("click",function(e){
        filterValue = e.currentTarget.innerText.trim();
        ctaTitle = e.currentTarget.closest(".input_wrapper").querySelector(".input_label").innerText.trim();
        componentName = window.location.href.split("/").pop().split(".")[0];
        productId = '';
        filterAppy(filterValue,ctaTitle,componentName,productId);
    });
});

// policy Download dropdown Analytics End


// policy Download dropdown Analytics Start

var policyDownloadCard = document.querySelectorAll(".policy-account-download .fund-factsheet .vip-funds .vipfund .download-cards .cards p a");
policyDownloadCard.forEach(function(element){
    element.addEventListener("click",function(e){
        documentTitle = e.currentTarget.innerText.trim();
        selectedMonth = e.currentTarget.closest(".fund-factsheet").querySelector(".fp-Input .funds-drp .selectedText").innerText.trim();
        selectedYear = '';
        componentName = window.location.href.split("/").pop().split(".")[0];
        productId = '';
        downloadDocument(documentTitle,selectedMonth,selectedYear,componentName,productId);
        vippolicyacdownloadDocument(documentTitle,selectedMonth,'vip download card',productId);
    });
});

// policy Download dropdown Analytics End