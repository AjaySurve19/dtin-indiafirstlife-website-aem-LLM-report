import { callGetSearchResultApi } from "./api";
import { renderContent, renderSearchPageFn,renderTabsSearch} from "./render";
import { getSanitizedQueryParam } from "../../../common/common-style/js/commonFn";

$(document).ready(function () {
    const currentUrl = window.location.href;
    const searchParams = new URLSearchParams(new URL(currentUrl).search);
    const resultValue = getSanitizedQueryParam('result');
    console.log(resultValue);
    if (resultValue != "" && resultValue != undefined) {
        $('.search-result-text').text(resultValue);
        searchResultFn(resultValue);
    }
});

function searchResultFn(inputValue) {
    // Check if input value is at least 3 characters long and if result count exists
    if (inputValue.length >= 3) {

        callGetSearchResultApi(inputValue)
            .then(function (res) {
                let resultData = res?.searchResult || [];

                console.log(res);
                if (resultData.length > 0) {
                    /* renderTabsSearch(resultData); */
                    renderContent(resultData)
                    //renderSearchPageFn(resultData, assetData, cfResult, count);
                }
                if (resultData.length == 0) { 
                    document.querySelector(".result_page-heading_div h2").innerHTML = "No Results Found for " + inputValue;
                    document.querySelector(".result_page-heading_div-subheading").innerHTML = "";
                    document.querySelector("#searchtabs").style.display = "none";
                }
            })
            .catch(function (error) {
                console.error(error);
            });
    }
}
/* function removeDuplicates(arr, key) {
    return arr.reduce((acc, current) => {
        const x = acc.find(item => item[key] === current[key]);
        if (!x) {
            return acc.concat([current]);
        } else {
            return acc;
        }
    }, []);
} */