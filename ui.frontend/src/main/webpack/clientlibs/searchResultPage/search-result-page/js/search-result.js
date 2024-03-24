import { callGetSearchResultApi } from "./api";
import { renderSearchPageFn } from "./render";

$(document).ready(function () {
    tabclicks();
    const currentUrl = window.location.href;
    const searchParams = new URLSearchParams(new URL(currentUrl).search);
    const resultValue = searchParams.get('result');
    console.log(resultValue);
    if (resultValue != "" && resultValue != undefined) {
        $('.search-result-text').text(resultValue);
        searchResultFn(resultValue);
    }
});
function tabclicks() {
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
                renderSearchPageFn(resultData, assetData, cfResult, count);
            })
            .catch(function (error) {
                console.error(error);
            });
    }
}