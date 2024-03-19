export function generateSearchResultRequest(searchText) {

    var pageRootPathsArray = $('.pageRootPaths').map(function () {
        return $(this).val().trim();
    }).get();
    var pdfRootPathsArray = $('.pdfRootPaths').map(function () {
        return $(this).val().trim();
    }).get();
    var cfRootPathsArray = $('.cfRootPaths').map(function () {
        return $(this).val().trim();
    }).get();

    let searchResultReqObj = {
        "data": {
            "requestJson": {
                "pageRootPaths": pageRootPathsArray,
                "pdfRootPaths": pdfRootPathsArray,
                "cfRootPaths": [{
                    "productName": "",
                    "productImage": "productImage",
                    "productDescription": "productDescription",
                    "productBenefits": "productBenefits",
                    "productBuyNowUrlAndCtaText": "productBuyNowUrlAndCtaText",
                    "porductDetailPageUrl": "porductDetailPageUrl"
                }],
                "searchText": searchText
            }
        }
    };

    return searchResultReqObj;
}

