export function generateSearchResultRequest(searchText) {

    let searchResultReqObj = {};
    searchResultReqObj = {
        "data": {
            "requestJson": {
                "pageRootPaths": ["/content/ifliwebsite/in/en"],
                "pdfRootPaths": ["/content/dam/ifliwebsite"],
                "cfRootPaths": [""],
                "searchText": searchText
            }
        }
    }

    return searchResultReqObj;

}