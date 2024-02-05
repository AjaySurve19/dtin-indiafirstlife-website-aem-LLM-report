import { apipdfDetail } from "./api";
import { toChangeDateFormate } from "./biz";

var pdfdetails;
document.addEventListener('DOMContentLoaded', function () {
    apipdfDetail();
});

export function renderddropdown(resp) {
    pdfdetails = resp;

    document.querySelectorAll(".download_period-wrapper .input_wrapper[data-dropdown-key]").forEach(function (drop) {
        let dropitem = drop.getAttribute("data-dropdown-key").trim();

        const currentFolderNamesArray = resp.responseJson.map(function (item) {
            return item[dropitem];
        });
        sortRenderdropdown(currentFolderNamesArray, drop);
        drop.querySelector(".dropdown_wrap .dropdown-content").addEventListener("click", function (event) {
            rendercards(event, dropitem);
        });
    });
    document.querySelectorAll(".download_period-wrapper .input_wrapper[data-click]").forEach(function (element) {
        let elementselect = element.getAttribute("data-click").trim();
        if (elementselect == "true") {
            element.querySelector(".dropdown_wrap .dropdown-content li").click();
        }
    });
}


/**Render HTML dropdown and compare dropdown and render cards */
function rendercards(event, dropitem) {
    document.querySelector(".download_period-wrapper .lowerLayer_flex").innerHTML = '';
    let cards = pdfdetails.responseJson;

    let selectedtarget = event.target.closest(".input_wrapper").getAttribute("data-dropdown-key");

    if (event.target.closest(".input_wrapper").nextElementSibling != null) {
        let nextelement = event.target.closest(".input_wrapper").nextElementSibling.getAttribute("data-dropdown-key");
        let currentFolder = [];
        cards.map(function (item) {
            if (item[selectedtarget] == event.target.closest(".dropdown-content").parentElement.querySelector("p").innerHTML) {
                currentFolder.push(item[nextelement]);
            }
        });
        cards.sort((a, b) => {
            const headingA = a.heading || ""; // Default to an empty string if "heading" is undefined
            const headingB = b.heading || ""; // Default to an empty string if "heading" is undefined
            return headingA.localeCompare(headingB);
        })
        //event.target.closest(".input_wrapper").querySelector(".selectedText").innerHTML = event.target.closest(".input_wrapper").querySelector(".input_label").innerHTML;
        event.target.closest(".input_wrapper").nextElementSibling.querySelector(".selectedText").innerHTML = event.target.closest(".input_wrapper").nextElementSibling.querySelector(".input_label").innerHTML;
        sortRenderdropdown(currentFolder, event.target.closest(".input_wrapper").nextElementSibling);
        for (let i = 0; i < cards.length; i++) {
            let currentdrop = event.target.querySelector("a");
            if (currentdrop == null) {
                currentdrop = event.target.innerHTML;
            } else {
                currentdrop = event.target.querySelector("a").innerHTML;
            }
            if (currentdrop.toLowerCase().trim() == cards[i][event.target.closest(".input_wrapper").getAttribute("data-dropdown-key").trim()]) {
                rendercardsHTML(cards[i]);
            }
        }

        event.target.closest(".input_wrapper").nextElementSibling.querySelector(".dropdown_wrap .dropdown-content").addEventListener("click", function (event) {
            rendercards(event, dropitem);
        });
    } else {
        for (let i = 0; i < cards.length; i++) {
            let currentdrop = event.target.querySelector("a");
            if (currentdrop == null) {
                currentdrop = event.target.innerHTML;
            } else {
                currentdrop = event.target.querySelector("a").innerHTML;
            }
            if (currentdrop.toLowerCase().trim() == cards[i][event.target.closest(".input_wrapper").getAttribute("data-dropdown-key").trim()]
                && event.target.closest(".input_wrapper").previousElementSibling.querySelector(".selectedText").innerHTML.toLowerCase().trim() ==
                cards[i][event.target.closest(".input_wrapper").previousElementSibling.getAttribute("data-dropdown-key").toLowerCase().trim()]) {
                rendercardsHTML(cards[i]);
            }
        }
    }

}

/*Cards HTML*/
export function rendercardsHTML(card) {
    let cardsinnerHTML = '';
    let publishDate = card.date ? toChangeDateFormate(card.date) : "";

    cardsinnerHTML = '<a href="' + card.url + '" class="pdfCard_redirect">' +
        '       <div class="pdfCards">' +
        '           <div class="pdfCard_title">' +
        '               <span>' + card.heading + '</span>' +
        '           </div>' +
        '           <div class="pdfCard_date">' +
        '               <img class="avatar" src="' + card.investorImage + '" alt="img">' +
        '               <div class="pdfCard_date-info">' +
        '                   <span class="date">' + publishDate + '</span>' +
        '                   <span class="uname">' + card.name + '</span>' +
        '               </div>' +
        '           </div>' +
        '       </div>' +
        '    </a>';

    document.querySelector(".download_period-wrapper .lowerLayer_flex").innerHTML += cardsinnerHTML
}

/**Get Unquiue values for Dropdown */
function sortRenderdropdown(currentFolderNamesArray, drop) {

    // Unique Values
    const uniqueArray = Array.from(new Set(currentFolderNamesArray));

    // Sort in descending order
    const sortedArray = uniqueArray.sort((a, b) => customSort(a, b));

    console.log("Sorted Array: " + sortedArray);


    sortedArray.sort((a, b) => {
        const monthOrder = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        return monthOrder.indexOf(a.charAt(0).toUpperCase() + a.slice(1)) - monthOrder.indexOf(b.charAt(0).toUpperCase() + b.slice(1));
    });

    // Camel Case
    const camelCaseArray = sortedArray.map(item => {
        const camelCase = item.replace(/-([a-z])/g, (match, group) => group.toUpperCase());
        return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
    });

    drop.querySelector(".dropdown_wrap .dropdown-content").innerHTML = '';

    // Render HTML For Dropdown on basis of data-dropdown-key attribute
    camelCaseArray.forEach((currentValue, index) => {
        let dropitems = '<li class=""><a>' + currentValue + '</a></li>';
        drop.querySelector(".dropdown_wrap .dropdown-content").innerHTML += dropitems;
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
