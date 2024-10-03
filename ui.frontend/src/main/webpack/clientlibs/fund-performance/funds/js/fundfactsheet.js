import { filterAppy } from "../../../analytics/js/data-layer";

var fundfact =null;
export function funddropdown(resp) { 

    if (fundfact == null) { 
        fundfact = resp.responseJson;
    }
    document.querySelectorAll(".ifl-fund-performance .fund-detail-main .individualcard .fund-factsheet .input_wrapper[data-dropdown-key]").forEach(function (drop) {
        let dropitem = drop.getAttribute("data-dropdown-key").trim();
        const currentFolderNamesArray= fundfact.map(function (item) {
            return item[dropitem];
        });
        sortfundsRenderdropdown(currentFolderNamesArray,drop);
        drop.querySelector(".dropdown_wrap .dropdown-content").addEventListener("click", function (event) {
            renderpdf(event, dropitem,fundfact);
        });
    });
}

function renderpdf(event, dropitem,response) { 
    if (document.querySelectorAll(".ifl-fund-performance .fund-detail-main .individualcard .fund-factsheet .input_wrapper").length > 1) { 
        let selectedtarget = event.target.closest(".input_wrapper").getAttribute("data-dropdown-key");
        if (event.target.closest(".input_wrapper").nextElementSibling != null) {
            let nextelement = event.target.closest(".input_wrapper").nextElementSibling.getAttribute("data-dropdown-key");
            const groupedData = groupBy(response, selectedtarget);
            let currentdrop = event.target.closest("a")
            if (currentdrop == null) {
                currentdrop =event.target.querySelector("a").innerHTML;
            } else { 
                currentdrop =  event.target.innerHTML;
            }
            event.target.closest(".input_wrapper").nextElementSibling.querySelector(".selectedText").innerHTML = event.target.closest(".input_wrapper").nextElementSibling.querySelector(".input_label").innerHTML;
            const selectobj = groupedData[currentdrop.toLowerCase()];
            sortfundsRenderdropdown(Object.keys(groupBy(selectobj,nextelement)), event.target.closest(".input_wrapper").nextElementSibling, nextelement);
            for (var i = 0; i < selectobj.length;i++) { 
                document.querySelector(".ifl-fund-performance .individualcard .factsheet-card-wrap [data-fundpdf]").href=selectobj[i].url+".coredownload.inline.pdf";
            }
            event.target.closest(".input_wrapper").nextElementSibling.querySelector(".dropdown_wrap .dropdown-content").addEventListener("click", function (event) {
                funddropdown(response);
            });
        } else { 
            let currentdrop = "";
            let firstselected = event.target.closest(".input_wrapper").previousElementSibling.querySelector(".selectedText").innerHTML;
            let selcteddata;
            if (firstselected != event.target.closest(".input_wrapper").previousElementSibling.querySelector(".input_label").innerHTML) {
                const groupedData = groupBy(response, event.target.closest(".input_wrapper").previousElementSibling.getAttribute("data-dropdown-key"));
                selcteddata = groupBy(groupedData[firstselected.toLowerCase()], selectedtarget);
                currentdrop = event.target.closest("a")
                if (currentdrop == null) {
                    currentdrop = event.target.querySelector("a").innerHTML
                    selcteddata = selcteddata[event.target.querySelector("a").innerHTML];
                } else {
                    currentdrop = event.target.innerHTML;
                    selcteddata = selcteddata[event.target.innerHTML];
                }
            } else { 
                
                currentdrop = event.target.closest("a")
                if (currentdrop == null) {
                    currentdrop = event.target.querySelector("a").innerHTML
                } else {
                    currentdrop = event.target.innerHTML;
                }
                selcteddata = groupBy(response, selectedtarget);
                selcteddata=selcteddata[currentdrop];
            }
           
            for (var i = 0; i < selcteddata.length;i++) { 
                document.querySelector(".ifl-fund-performance .individualcard .factsheet-card-wrap [data-fundpdf]").href=selcteddata[i].url+".coredownload.inline.pdf";
            }
        }
    }
}
/**Get Unquiue values for Dropdown */
function sortfundsRenderdropdown(currentFolderNamesArray,drop) {
    const uniqueArray = Array.from(new Set(currentFolderNamesArray));
    const sortedArray = uniqueArray.sort((a, b) => customSort(a, b));
    sortedArray.sort((a, b) => {
        const monthOrder = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
        return monthOrder.indexOf(a.charAt(0).toUpperCase() + a.slice(1)) - monthOrder.indexOf(b.charAt(0).toUpperCase() + b.slice(1));
    });
    const camelCaseArray = sortedArray.map(item => {
        const camelCase = item.replace(/(?<!\d)-(?!\d)/g, ' ') 
                               .toLowerCase() 
            .replace(/(?:^|\s)\w/g, match => match.toUpperCase()); 
            return camelCase;
    });

    drop.querySelector(".dropdown_wrap .dropdown-content").innerHTML = '';

    camelCaseArray.forEach((currentValue, index) => {
        let dropitems = '<li class=""><a>' + currentValue + '</a></li>';
        drop.querySelector(".dropdown_wrap .dropdown-content").innerHTML += dropitems;
    });
    drop.querySelectorAll(".dropdown_wrap .dropdown-content li").forEach(function(e){
        e.addEventListener("click", function (event) {
            if(!event.currentTarget.classList.contains("analytics-call-triggered")){
                event.currentTarget.classList.add("analytics-call-triggered")
                filterAppy(event.currentTarget.innerText.trim(),event.currentTarget.closest(".input_wrapper").querySelector(".input_label").innerText.trim(),window.location.href.split("/").pop().split(".")[0].split("#")[0],"");
            }
        });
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
function groupBy(array, key) {
    return array.reduce((result, obj) => {
        (result[obj[key]] = result[obj[key]] || []).push(obj);
        return result;
    }, {});
}