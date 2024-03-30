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

    let searchResultReqObj = {
        "data": {
            "requestJson": {
                "pageRootPaths": pageRootPathsArray,
                "pdfRootPaths": pdfRootPathsArray,
                "cfRootPaths": cfRootPathsArray,
                "searchText": searchText
            }
        }
    };

    return searchResultReqObj;
}

