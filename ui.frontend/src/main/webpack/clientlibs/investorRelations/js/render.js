import { apipdfDetail } from "./api";
import { downloadPdfAnalytics } from "./analytics";
import { downloadPdfFilterAnalytics } from "./analytics";
var pdfdetails={};
var staticcards;
var analyticsFlag=false;
var filterClickFlag=false;
document.addEventListener('DOMContentLoaded', function () {
    staticcards = document.querySelector(".invester-relation .Annual-Report").innerHTML;
    apipdfDetail();
});

export function renderddropdown(resp,path) {
    pdfdetails[path] = resp;

    document.querySelectorAll("[data-sectionpathname='"+path+"'].invester-relation .medi-addr[data-dropdown-key]").forEach(function (drop) {
        let dropitem = drop.getAttribute("data-dropdown-key").trim();

        const currentFolderNamesArray = resp.responseJson.map(function (item) {
            return item[dropitem];
        });
        sortRenderdropdown(currentFolderNamesArray,drop);
        drop.querySelector(".dropdown_wep .dropdown-contnt").addEventListener("click", function (event) {
            if(event.target.closest(".dropdown-search__wrap"))
            {
                // event.target.stopImmediatePropagation();
                event.target.addEventListener("keyup",function(e) {
                    if(e.currentTarget.value == "")
                    {
                        e.currentTarget.closest(".dropdown-search__wrap").querySelector(".dropdown-search__close").style.display = "none";
                    }
                    else{
                        e.currentTarget.closest(".dropdown-search__wrap").querySelector(".dropdown-search__close").style.display = "block";
                    }
                    let dropValues = e.currentTarget.closest("ul").querySelectorAll("li");
                    for (let i = 0; i < dropValues.length; i++) {
                        let txtValue = dropValues[i].innerText.toLowerCase();
                        if (txtValue.indexOf(e.currentTarget.value.toLowerCase()) > -1) {
                            dropValues[i].style.display = "";
                        } else {
                            dropValues[i].style.display = "none";
                        }
                        }
                });
                document.querySelectorAll(".dropdown-search__close").forEach(function(btn){
                    btn.addEventListener("click",function(elem){
                        elem.currentTarget.previousElementSibling.value = "";
                        elem.currentTarget.closest("ul").querySelectorAll("li").forEach(function(dropElems) {
                            dropElems.style.display = "";
                        });
                    });
                });
            }
            else
            {
                rendercards(event, dropitem,path);
                if(filterClickFlag){
                    downloadPdfFilterAnalytics(event);
                }
            }
        });
    });
    document.querySelectorAll(".invester-relation .medi-addr[data-click]").forEach(function(element){
        let elementselect = element.getAttribute("data-click").trim();
        if (elementselect == "true") { 
            filterClickFlag = false;
            element.querySelector(".dropdown_wep .dropdown-contnt li").click();
            if(element.dataset.dropdownKey == 'currentfolder_name' ){
                analyticsFlag = true;
            }
        }
    });
    filterClickFlag = true;
    // document.querySelectorAll(".investor-relation-column .financial-year [data-dropdown-key=\"parent_folder_name\"] .dropdown_cont .dropdown_wep .dropdown-contnt li").forEach(function (e) {
    //     e.addEventListener("click", function (event) {
    //         if(filterClickFlag){
    //             downloadPdfFilterAnalytics(event);
    //         }
    //     });
    // });
}


/**Render HTML dropdown and compare dropdown and render cards */
function rendercards(event, dropitem,path) {
    document.querySelector("[data-sectionpathname='"+path+"'].invester-relation .Annual-Report").innerHTML = '';
    let cards = pdfdetails[path].responseJson;
    let dropdown = document.querySelectorAll("[data-sectionpathname='"+path+"'].invester-relation .medi-addr[data-dropdown-key]");
    if (dropdown.length == 1) {
        for (let i = 0; i < cards.length; i++) {
            let currentdrop = event.target.querySelector("a");
            if (currentdrop == null) {
                currentdrop = event.target.innerHTML;
            } else {
                currentdrop = event.target.querySelector("a").innerHTML;
            }
            if (currentdrop.toLowerCase().trim().toLowerCase().replaceAll(" ","-") == cards[i][event.target.closest(".medi-addr").getAttribute("data-dropdown-key").trim()]) {
                rendercardsHTML(cards[i],path);
            }
        }
    } else {
        let selectedtarget = event.target.closest(".medi-addr").getAttribute("data-dropdown-key");

        if (event.target.closest(".medi-addr").nextElementSibling != null) {
            let nextelement = event.target.closest(".medi-addr").nextElementSibling.getAttribute("data-dropdown-key");
            let currentFolder = [];
            cards.map(function (item) {
                if (item[selectedtarget] == event.target.closest(".dropdown-contnt").parentElement.querySelector("p").innerHTML.toLowerCase().replaceAll(" ","-")) {
                    currentFolder.push(item[nextelement.trim()]);
                }
            });
            cards.sort((a, b) => {
                const headingA = a.heading || ""; // Default to an empty string if "heading" is undefined
                const headingB = b.heading || ""; // Default to an empty string if "heading" is undefined
                return headingA.localeCompare(headingB);
            })
            // event.target.closest(".medi-addr").nextElementSibling .querySelector(".selectedTex").innerHTML = event.target.closest(".medi-addr").nextElementSibling.querySelector(".add-label").innerHTML;
            event.target.closest(".medi-addr").nextElementSibling .querySelector(".selectedTex").innerText = event.target.closest(".medi-addr").nextElementSibling .querySelector(".selectedTex").innerText = event.target.closest(".medi-addr").nextElementSibling.querySelector(".dropdown_wep .dropdown-contnt li").innerText.trim();
            sortRenderdropdown(currentFolder, event.target.closest(".medi-addr").nextElementSibling);
            event.target.closest(".medi-addr").nextElementSibling.querySelector(".dropdown_wep .dropdown-contnt li").classList.add("active");
            for (let i = 0; i < cards.length; i++) {
                let currentdrop = event.target.closest("a")==null?event.target.querySelector("a").innerHTML:event.target.closest("a").innerHTML;
                if (currentdrop == null) {
                    currentdrop = event.target.innerHTML;
                } else {
                    currentdrop = event.target.closest("a")==null?event.target.querySelector("a").innerHTML:event.target.closest("a").innerHTML;
                }
                if (currentdrop.toLowerCase().trim().toLowerCase().replaceAll(" ","-") == cards[i][event.target.closest(".medi-addr").getAttribute("data-dropdown-key").trim()] && event.target.closest(".medi-addr").nextElementSibling.querySelector(".dropdown_wep .dropdown-contnt li ").innerText.toLowerCase().trim().toLowerCase().replaceAll(" ","-") == cards[i][nextelement]) {
                    rendercardsHTML(cards[i],path);
                }
            }
            
            event.target.closest(".medi-addr").nextElementSibling.querySelector(".dropdown_wep .dropdown-contnt").addEventListener("click", function (event) {
                if (!event.target.closest(".dropdown-search__wrap")) {
                    rendercards(event, dropitem,path);
                    if(event.target.closest(".medi-addr").dataset.dropdownSearch == "true"){
                        event.target.closest(".dropdown-contnt").querySelector(".dropdown-search").value = "";
                        event.target.closest(".dropdown-contnt").querySelector(".dropdown-search__close").style.display = "none";
                        event.target.closest(".dropdown-contnt").querySelectorAll("li").forEach(function(dropElems) {
                            dropElems.style.display = "";
                        });
                    }
                }
            });
        } else {
            for (let i = 0; i < cards.length; i++) {
                let currentdrop = event.target.closest("a")==null?event.target.querySelector("a").innerHTML:event.target.closest("a").innerHTML;
                if (currentdrop == null) {
                    currentdrop = event.target.innerHTML;
                } else {
                    currentdrop = event.target.closest("a")==null?event.target.querySelector("a").innerHTML:event.target.closest("a").innerHTML;
                }
                if (currentdrop.toLowerCase().trim().replaceAll(" ","-") == cards[i][event.target.closest(".medi-addr").getAttribute("data-dropdown-key").trim()]
                    && event.target.closest(".medi-addr").previousElementSibling.querySelector(".selectedTex").innerHTML.toLowerCase().trim().replaceAll(" ","-") ==
                    cards[i][event.target.closest(".medi-addr").previousElementSibling.getAttribute("data-dropdown-key").toLowerCase().trim().replaceAll(" ","-")]) {
                    rendercardsHTML(cards[i],path);
                }
            }
         }
    }
    document.querySelector("[data-sectionpathname='"+path+"'].invester-relation .Annual-Report").innerHTML += staticcards;
    document.querySelectorAll("[data-sectionpathname='"+path+"'].invester-relation .Annual-Report .Report-card").forEach(function(element){
        element.addEventListener("click",function(event){
            downloadPdfAnalytics(event,path);
        });
    });
    // document.querySelectorAll(".investor-relation-column .financial-year [data-dropdown-key=\"currentfolder_name\"] .dropdown_cont .dropdown_wep .dropdown-contnt li").forEach(function (e) {
    //     e.addEventListener("click", function (event) {
    //         if(analyticsFlag && filterClickFlag){
    //             downloadPdfFilterAnalytics(event);
    //         }
    //     });
    // });
}
/**Render All Cards */
export function renderAllcards(resp,path) { 
    if(path.length){
        document.querySelector("[data-sectionpathname='"+path+"'].invester-relation .Annual-Report").innerHTML = '';
        let cards = resp.responseJson;
        cards.sort((a, b) => {
            const headingA = a.heading || ""; // Default to an empty string if "heading" is undefined
            const headingB = b.heading || ""; // Default to an empty string if "heading" is undefined
            return headingA.localeCompare(headingB);
        })
        for (let i = 0; i < cards.length; i++) { 
            rendercardsHTML(cards[i],path);
        }
        document.querySelector("[data-sectionpathname='"+path+"'].invester-relation .Annual-Report").innerHTML += staticcards;
        document.querySelectorAll("[data-sectionpathname='"+path+"'].invester-relation .Annual-Report .Report-card").forEach(function(element){
            element.addEventListener("click",function(event){
                downloadPdfAnalytics(event,path);
            });
        });
    }
    else{
        document.querySelectorAll(".investor-relation-container .invester-relation .Annual-Report .Report-card").forEach(function(element){
            element.addEventListener("click",function(event){
                downloadPdfAnalytics(event,"");
            });
        });
    }
}
/*Cards HTML*/ 
export function rendercardsHTML(card,path) {
    let cardsinnerHTML = '';
    cardsinnerHTML = '<a href="' + card.url + '.coredownload.inline.pdf" class="Report-card" target="_blank">'
    cardsinnerHTML += '<div class="Report-par">'
    cardsinnerHTML += '<h3>' + card.heading + '</h3>'
    cardsinnerHTML += '</div>'
    cardsinnerHTML += '<div class="Rpt-img">'
    cardsinnerHTML += '<img src="/content/dam/ifliwebsite/icons/investor-relation-icons.svg" alt="invester-rel">'
    cardsinnerHTML += '</div>'
    cardsinnerHTML += '</a>';
    document.querySelector("[data-sectionpathname='"+path+"'].invester-relation .Annual-Report").innerHTML += cardsinnerHTML
}

/**Get Unquiue values for Dropdown */
function sortRenderdropdown(currentFolderNamesArray,drop) {

    // Unique Values
    const uniqueArray = Array.from(new Set(currentFolderNamesArray));

    // Sort in descending order
    const sortedArray = uniqueArray.sort((a, b) => customSort(a, b));

    //console.log("Sorted Array: " + sortedArray);
   

    sortedArray.sort((a, b) => {
        const monthOrder = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        return monthOrder.indexOf(a.charAt(0).toUpperCase() + a.slice(1)) - monthOrder.indexOf(b.charAt(0).toUpperCase() + b.slice(1));
    });
    
    // Camel Case
    const camelCaseArray = sortedArray.map(item => {
        const camelCase = item.replace(/(?<!\d)-(?!\d)/g, ' ') // Replace hyphens with spaces
                               .toLowerCase() // Convert entire string to lowercase
                               .replace(/(?:^|\s)\w/g, match => match.toUpperCase()); // Convert to title case
        return camelCase;
    });

    drop.querySelector(".dropdown_wep .dropdown-contnt").innerHTML = '';
    if(drop.dataset.dropdownKey == "currentfolder_name" && drop.dataset.dropdownSearch == "true")
    {
        drop.querySelector(".dropdown_wep .dropdown-contnt").innerHTML += '<div class="dropdown-search__wrap"><input class="dropdown-search" type="text" placeholder="Search.." id="searchDropItem"><img src="/content/dam/ifliwebsite/icons/right-icon-placeholder.svg" alt="right-icon-placeholder" class="dropdown-search__close custom-close-btn" style="display: none;"></div>';
    }

    // Render HTML For Dropdown on basis of data-dropdown-key attribute
    camelCaseArray.forEach((currentValue, index) => {
        let dropitems = '<li class=""><a>' + currentValue + '</a></li>';
        drop.querySelector(".dropdown_wep .dropdown-contnt").innerHTML += dropitems;
    });
}
/*Custom Sort For Descending  */
function customSort(itemA, itemB) {
    function extractValues(item) {
        const regexYearRange = /(\d{4})-(\d{4})/;
        const regexYear = /(\d{4})/;
        const regexMonthDay = /([a-zA-Z]+)-(\d{1,2})/;

        const matchYearRange = item.match(regexYearRange);
        const matchYear = item.match(regexYear);
        const matchMonthDay = item.match(regexMonthDay);

        if (matchYearRange) {
            return [parseInt(matchYearRange[1]), parseInt(matchYearRange[2]), 'year-range'];
        } else if (matchYear) {
            return [parseInt(matchYear[1]), parseInt(matchYear[1]), 'year'];
        } else if (matchMonthDay) {
            return [0, parseInt(matchMonthDay[2]), 'month-day'];
        } else {
            return [];
        }
    }

    function compareValues(valueA, valueB) {
        if (valueA[2] !== valueB[2]) {
            return valueA[2] === 'year' ? -1 : 1;
        }

        // If both are of the same type, compare their values
        return valueB[0] - valueA[0] || valueB[1] - valueA[1];
    }

    const valuesA = extractValues(itemA);
    const valuesB = extractValues(itemB);

    return compareValues(valuesA, valuesB);
}
