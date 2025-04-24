import { callGetSearchResultApi } from "./api";
import { renderSearchPageFn,renderTabsSearch} from "./render";
import { getSanitizedQueryParam } from "../../../common/common-style/js/commonFn";

$(document).ready(function () {
    tabclicks();
    const currentUrl = window.location.href;
    const searchParams = new URLSearchParams(new URL(currentUrl).search);
    const resultValue = getSanitizedQueryParam('result');
    console.log(resultValue);
    if (resultValue != "" && resultValue != undefined) {
        $('.search-result-text').text(resultValue);
        searchResultFn(resultValue);
    }
});
export function tabclicks() {
    $('.tabs_div-tab_evt').on('click', function () {
        var thisTabDataAttrVal = $(this).attr("data-result-tab");
        $("[data-result_tab-content='" + thisTabDataAttrVal + "']").removeClass('dsp-none').siblings(".result_page-tab_content").addClass('dsp-none');
        $(this).addClass('active').siblings('.tabs_div-tab_evt').removeClass('active');
    })
}

function searchResultFn(inputValue) {
    // Check if input value is at least 3 characters long and if result count exists
    if (inputValue.length >= 3) {

        callGetSearchResultApi(inputValue)
            .then(function (res) {
                let resultData = res?.searchResult || [];
                let assetData = res?.assetResult || [];
                let cfResult = res?.cfResult || [];
                var count = $('.resultCount').map(function () {
                    return $(this).val().trim();
                }).get();

                console.log(res);
                if (resultData.length > 0 || assetData.length > 0 || cfResult.length > 0) {
                    renderTabsSearch(resultData, assetData, removeDuplicates(cfResult));
                    //renderSearchPageFn(resultData, assetData, cfResult, count);
                }
                if (resultData.length == 0 && assetData.length == 0 && cfResult.length== 0) { 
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