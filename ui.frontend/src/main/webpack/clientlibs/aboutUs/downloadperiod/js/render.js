import { apipdfDetail } from "./api";
import { toChangeDateFormate } from "./biz";

var pdfdetails;
document.addEventListener('DOMContentLoaded', function () {
    cardDetails();
    apipdfDetail();
});

export function renderddropdown(resp) {
    pdfdetails = resp;

    let renderdCards = JSON.parse(localStorage.getItem('cardDetails'));
    let totalcards = [...resp.responseJson, ...renderdCards];
    let latestcards = latestcard(totalcards);
    const latestCard = latestcards[0];


    document.querySelectorAll(".download_period-wrapper .input_wrapper[data-dropdown-key]").forEach(function (drop) {
        let dropitem = drop.getAttribute("data-dropdown-key").trim();

        const currentFolderNamesArray = totalcards.map(function (item) {
            return item[dropitem];
        });
        sortRenderdropdown(currentFolderNamesArray, drop);
        drop.querySelector(".dropdown_wrap .dropdown-content").addEventListener("click", function (event) {
            rendercards(event, dropitem);
        });
    });

    const monthWrapper = document.querySelector('.input_wrapper[data-dropdown-key="currentfolder_name"]');
    const monthList = [...monthWrapper.querySelectorAll(".dropdown-content li a")];
    const monthMatch = monthList.find(el => el.textContent.trim().toLowerCase() === latestCard.currentfolder_name.toLowerCase());
 
    if (monthMatch) {
        monthWrapper.querySelector('.selectedText').innerHTML = monthMatch.textContent;
        const event = new MouseEvent("click", { bubbles: true });
        monthMatch.closest("li").dispatchEvent(event);
    }

    const yearWrapper = document.querySelector('.input_wrapper[data-dropdown-key="parent_folder_name"]');
    const yearList = [...yearWrapper.querySelectorAll(".dropdown-content li a")];
    const yearMatch = yearList.find(el => el.textContent.trim().toLowerCase() === latestCard.parent_folder_name.toLowerCase());

    if (yearMatch) {
        yearWrapper.querySelector('.selectedText').innerHTML = yearMatch.textContent;
        // Simulate manual event to trigger month dropdown update
        const event = new MouseEvent("click", { bubbles: true });
        yearMatch.closest("li").dispatchEvent(event);
    }


    // document.querySelectorAll(".download_period-wrapper .input_wrapper[data-click]").forEach(function (element) {
    //     let elementselect = element.getAttribute("data-click").trim();
    //     if (elementselect == "true") {
    //         element.querySelector(".dropdown_wrap .dropdown-content li").click();
    //     }
    // });
}


/**Render HTML dropdown and compare dropdown and render cards */
export function rendercards(event, dropitem) {
    document.querySelector(".download_period-wrapper .lowerLayer_flex").innerHTML = '';
    let renderdCards = JSON.parse(localStorage.getItem('cardDetails'));
    let cards = pdfdetails.responseJson;
    cards = [...cards, ...renderdCards];

    let selectedtarget = event.target.closest(".input_wrapper").getAttribute("data-dropdown-key");

    if (event.target.closest(".input_wrapper").nextElementSibling != null) {
        let nextelement = event.target.closest(".input_wrapper").nextElementSibling.getAttribute("data-dropdown-key");
        let currentFolder = [];
        cards.map(function (item) {
            if (item[selectedtarget].toLowerCase().trim() == event.target.closest(".dropdown-content").parentElement.querySelector("p").innerHTML.toLowerCase().trim()) {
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
            if (currentdrop.toLowerCase().trim() == cards[i][event.target.closest(".input_wrapper").getAttribute("data-dropdown-key").toLowerCase().trim()]) {
                rendercardsHTML(cards[i]);
            }
        }

        event.target.closest(".input_wrapper").nextElementSibling.querySelector(".dropdown_wrap .dropdown-content").addEventListener("click", function (event) {
            rendercards(event, dropitem);
        });
    } else {
        for (let i = 0; i < cards.length; i++) {
            /* Search Button Click */
            if (event.target.closest(".input_wrapper").querySelector('#searchInput') && event.target.closest(".input_wrapper").querySelector('#searchInput').value != '') {

                let searchText = event.target.closest(".input_wrapper").querySelector('#searchInput').value.toLowerCase().trim();
                let selectedYearValue = event.target.closest('.download_period-wrapper').querySelector('.rightSideInput .input_wrapper[data-dropdown-key="parent_folder_name"] .selectedText').innerText;
                let cardYearValue = cards[i]['parent_folder_name'];
                let selectedMonthValue = event.target.closest('.download_period-wrapper').querySelector('.rightSideInput .input_wrapper[data-dropdown-key="currentfolder_name"] .selectedText').innerText.toLocaleLowerCase();
                let cardMonthValue = cards[i]['currentfolder_name'].toLocaleLowerCase();
                let cardHeading = cards[i].heading.toLocaleLowerCase();

                const searchTextArray = searchText.split(" ");
                var searchTextPdf;
                searchTextArray.forEach(function (word) {
                    searchTextPdf = (cardHeading).includes(word.toLowerCase());
                });
                if (searchTextPdf && selectedYearValue == cardYearValue && (selectedMonthValue.includes(cardMonthValue) || selectedMonthValue == 'select month')) {
                    rendercardsHTML(cards[i]);
                }

            } else {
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

    /* search button click no record found */
    if (document.querySelectorAll('.download_period-main-container .download_period-wrapper .lowerLayer_flex .pdfCard_redirect').length == 0) {
        document.querySelector(".download_period-wrapper .lowerLayer_flex").innerHTML = '';
        document.querySelector(".download_period-wrapper .lowerLayer_flex").innerHTML = "No records found";
    }

}

/*Cards HTML*/
export function rendercardsHTML(card) {
    let cardsinnerHTML = '';
    const pdfType = card.onlinePDF == "true" ? true : false;
    let publishDate = card.date ? toChangeDateFormate(card.date) : "";
    let investorImage = card.investorImage || card.default || '';
    let investorName = card.name || '';
    let cardUrl = card.url + '.coredownload.inline.pdf' || '';
    let cardHeading = card.heading || '';
    const openPdfNewTab = document.querySelector('.openPdfNewTab').value === 'true' ? ' target="_blank"' : '';
    const cardTarget = card.target;
    const target = cardTarget === 'true' ? 'target="_blank"' : openPdfNewTab;
    if (pdfType) {
        cardUrl = card.url;
    }

    cardsinnerHTML = '<a href="' + (cardUrl || '#') + '" class="pdfCard_redirect '+(cardHeading ? '' : 'dsp-none')+'" '+ (target) + '>' +
        '       <div class="pdfCards">' +
        '           <div class="pdfCard_title ' + (cardHeading ? '' : 'dsp-none') + '">' +
        '               <span>' + cardHeading + '</span>' +
        '           </div>' +
        '           <div class="pdfCard_date ' + (publishDate ? '' : 'dsp-none') + '">' +
        '               <img class="avatar ' + (investorImage ? '' : 'dsp-none') + '" src="' + investorImage + '" alt="img">' +
        '               <div class="pdfCard_date-info">' +
        '                   <span class="date ' + (publishDate ? '' : 'dsp-none') + '">' + publishDate + '</span>' +
        '                   <span class="uname ' + (investorName ? '' : 'dsp-none') + '">' + investorName + '</span>' +
        '               </div>' +
        '           </div>' +
        '       </div>' +
        '    </a>';

    document.querySelector(".download_period-wrapper .lowerLayer_flex").innerHTML += cardsinnerHTML;
}

/**Get Unquiue values for Dropdown */
function sortRenderdropdown(currentFolderNamesArray, drop) {

    /**Unique Values*/
    const uniqueArray = Array.from(new Set(currentFolderNamesArray));

    /**Sort in descending order*/
    const sortedArray = uniqueArray.sort((a, b) => customSort(a, b));

    // sortedArray.sort((a, b) => {
    //     const monthOrder = {
    //         "jan": 0,
    //         "feb": 1,
    //         "mar": 2,
    //         "apr": 3,
    //         "may": 4,
    //         "jun": 5,
    //         "jul": 6,
    //         "aug": 7,
    //         "sep": 8,
    //         "oct": 9,
    //         "nov": 10,
    //         "dec": 11
    //     };
        
    //     return monthOrder.indexOf(a.slice(0, 3).toLowerCase()) - monthOrder.indexOf(b.slice(0, 3).toLowerCase());
    // });
    const monthOrder = {
        "jan": 0,
        "feb": 1,
        "mar": 2,
        "apr": 3,
        "may": 4,
        "june": 5,
        "july": 6,
        "aug": 7,
        "sep": 8,
        "oct": 9,
        "nov": 10,
        "dec": 11
    };
    
    sortedArray.sort((a, b) => monthOrder[a] - monthOrder[b]);
    const camelCaseArray = sortedArray.map(item => {
        const camelCase = item.replace(/-([a-z])/g, (match, group) => group.toUpperCase());
        return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
    });
    drop.querySelector(".dropdown_wrap .dropdown-content").innerHTML = '';
    camelCaseArray.forEach((currentValue, index) => {
        let dropitems = '<li class=""><a>' + currentValue + '</a></li>';
        drop.querySelector(".dropdown_wrap .dropdown-content").innerHTML += dropitems;
    });

    if (camelCaseArray.length > 4) {
        drop.querySelector('.dropdown_container .dropdown-content').classList.add('overflow-scroll')
    }

}

/* Custom Sort For Descending */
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
            const month = matchMonthDay[1].toLowerCase();
            const monthIndex = ['jan', 'feb', 'mar', 'apr', 'may', 'june', 'july', 'aug', 'sep', 'oct', 'nov', 'dec'].indexOf(month);
            return [monthIndex, parseInt(matchMonthDay[2]), 'month-day'];
        } else {
            return [];
        }
    }

    function compareValues(valueA, valueB) {
        if (valueA[2] !== valueB[2]) {
            return valueA[2] === 'month-day' ? -1 : 1; // Prioritize month over year
        }

        // If both are of the same type, compare their values
        return valueB[0] - valueA[0] || valueB[1] - valueA[1];
    }

    const valuesA = extractValues(itemA);
    const valuesB = extractValues(itemB);

    return compareValues(valuesA, valuesB);
}


function cardDetails(){
    const cardBlocks  = document.querySelectorAll('.card-details .render-cards');
    const cardDetailsArray = [];
    cardBlocks.forEach(card => {
        const inputs = card.querySelectorAll('input');
        const cardData = {};

        inputs.forEach(input => {
            const key = input.name;
            const value = input.value;
            if(value){
                cardData[key] = value;
            }
        });

        cardDetailsArray.push(cardData);
    });
    localStorage.setItem('cardDetails', JSON.stringify(cardDetailsArray));
}

function latestcard(data){
    const monthMap = {
        jan: 1, feb: 2, mar: 3, apr: 4,
        may: 5, june: 6, july: 7, aug: 8,
        sep: 9, oct: 10, nov: 11, dec: 12
    };

    data.forEach(item => {
        const year = parseInt(item.parent_folder_name || "0");
        const month = monthMap[(item.currentfolder_name || "").toLowerCase()] || 1;
        // Default to the first of the month
        item.dateObj = new Date(year, month - 1, 1);
    });

    data.sort((a, b) => b.dateObj - a.dateObj);

    data.forEach(item => delete item.dateObj);

    const response = data;

    return response;  
}