import { replaceContentDomain } from "../../../common/common-style/js/replace-domain";

export function generateSearchResultRequest(searchText) {

    var pageRootPathsArray = $('.pageRootPaths').map(function () {
        if ($(this).val() != '') {
            return $(this).val().trim();
        }
    }).get();
    var pdfRootPathsArray = $('.pdfRootPaths').map(function () {
        if ($(this).val() != '') {
            return $(this).val().trim();
        }
    }).get();
    var cfRootPathsArray = $('.cfRootPaths').map(function () {
        if ($(this).val() != '') {
            return $(this).val().trim();
        }
    }).get();
    
    pageRootPathsArray = [replaceContentDomain(pageRootPathsArray[0])]

    let searchResultReqObj = {
        "data": {
            "requestJson": {
                "pageRootPaths": pageRootPathsArray,
                "searchText": searchText
            }
        }
    };
    if (pdfRootPathsArray.length > 0) {
        searchResultReqObj.data.requestJson.pdfRootPaths = pdfRootPathsArray;
    }
    if (cfRootPathsArray.length > 0) {
        searchResultReqObj.data.requestJson.cfRootPaths = cfRootPathsArray;
    }

    return searchResultReqObj;
}

