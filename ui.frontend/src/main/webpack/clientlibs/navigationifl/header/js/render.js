import {replaceDomain} from "../../../common/common-style/js/replace-domain";
import {suggestedsearchClick} from "../../../analytics/js/data-layer";
export function renderSearchResult(resultData, assetData, cfResult, count) {
    const $popularSearches = $('.popular_searches_div-popular_searches .searchresultstate');
    $popularSearches.empty(); // Clear existing content
    let i = 0;
    resultData = removeDuplicates(resultData, "url");
    assetData = removeDuplicates(assetData, "url");
    cfResult = removeDuplicates(cfResult, "productName");

    while (count > 0 && (i < resultData.length || i < assetData.length || i < cfResult.length)) {
        if (i < resultData.length && count > 0 && resultData[i] !== null && resultData[i] !== undefined && resultData[i] !== '') {
            $popularSearches.append(generateResultHTML(resultData[i]));
            count--;
        }
        if (i < assetData.length && count > 0 && assetData[i] !== null && assetData[i] !== undefined && assetData[i] !== '') {
            $popularSearches.append(generateResultPdfHTML(assetData[i]));
            count--;
        }
        if (i < cfResult.length && count > 0 && cfResult[i] !== null && cfResult[i] !== undefined && cfResult[i] !== '') {
            $popularSearches.append(generateResultProductHTML(cfResult[i]));
            count--;
        }
        i++;
    }
    $('.popular_searches_div-popular_searches .searchresultstate h3 a').click(function(element){
        suggestedsearchClick($("#header-search-evt").val(),element.currentTarget.innerText,'header search','');
    });
}

function generateResultHTML(data) {
    // Generate HTML for each data item
    let pageurl = replaceDomain(data.url);
    return `<h3><a href="${pageurl}">${data.title}</a></h3>`;
}

function generateResultPdfHTML(data) {
    // Generate HTML for each data item
    return `<h3><a href="${data.url}.coredownload.inline.pdf" target="_blank">${data.heading}</a></h3>`;
}

function generateResultProductHTML(data) { 
    return `<h3><a href="`+extracthtmlString(data.porductDetailPageUrl)+`">${data.productName}</a></h3>`;
}

function extracthtmlString(htmlString) {
    // Create a new DOMParser instance
    const parser = new DOMParser();

    // Parse the HTML string
    const parsedHtml = parser.parseFromString(htmlString, 'text/html');

    // Get the <a> element
    const anchorElement = parsedHtml.querySelector('a');
    let hrefValue;
    // Extract the href attribute value
    if (anchorElement) {
         hrefValue = anchorElement.getAttribute('href');
    }
    return hrefValue;
}

function removeDuplicates(arr, key) {
    return arr.reduce((acc, current) => {
        const x = acc.find(item => item[key] === current[key]);
        if (!x) {
            return acc.concat([current]);
        } else {
            return acc;
        }
    }, []);
}