import { filterAppy,downloadDocument, vippolicyacdownloadDocument } from "../../../analytics/js/data-layer";

// policy Download dropdown Analytics Start

var policyDownloadDropdown = document.querySelectorAll(".policy-account-download .fund-factsheet .fp-Input .funds-drp .dropdown_container .dropdown_wrap .dropdown-content li");
policyDownloadDropdown.forEach(function(element){
    element.addEventListener("click",function(e){
        var filterValue = e.currentTarget.innerText.trim();
        var ctaTitle = e.currentTarget.closest(".input_wrapper").querySelector(".input_label").innerText.trim();
        var componentName = window.location.href.split("/").pop().split(".")[0];
        var productId = '';
        filterAppy(filterValue,ctaTitle,componentName,productId);
    });
});

// policy Download dropdown Analytics End


// policy Download dropdown Analytics Start

var policyDownloadCard = document.querySelectorAll(".policy-account-download .fund-factsheet .vip-funds .vipfund .download-cards .cards p a");
policyDownloadCard.forEach(function(element){
    element.addEventListener("click",function(e){
        var documentTitle = e.target.innerText.trim();
        var selectedMonth = e.target.closest(".fund-factsheet").querySelector(".fp-Input .funds-drp .selectedText").innerText.trim();
        var selectedYear = '';
        var componentName = window.location.href.split("/").pop().split(".")[0];
        var productId = '';
        // downloadDocument(documentTitle,selectedMonth,selectedYear,componentName,productId);
        vippolicyacdownloadDocument(documentTitle,selectedMonth,'vip download card',productId);
    });
});

// policy Download dropdown Analytics End