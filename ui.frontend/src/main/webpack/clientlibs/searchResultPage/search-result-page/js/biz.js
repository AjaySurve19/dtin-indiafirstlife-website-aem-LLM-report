export function generateSearchResultRequest(searchText) {

    let searchResultReqObj = {};
    searchResultReqObj = {
        "data": {
            "requestJson": {
                "pageRootPaths": ["/content/ifliwebsite/in/en"],
                "pdfRootPaths": ["/content/dam/ifliwebsite"],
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
    }

    return searchResultReqObj;

}