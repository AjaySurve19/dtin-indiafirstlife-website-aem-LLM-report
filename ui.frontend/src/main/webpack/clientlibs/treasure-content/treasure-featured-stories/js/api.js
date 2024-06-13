import { rendertreasurecards } from "./render";

export function treasureapi(identifier) {

    var requestJson = {
        "requestJson": {
            "data":
            {
                "data": {
                    "path": document.querySelector(".treasure-featured-card .pagepath").getAttribute("name"),
                    "isCategory": true,
                    "isNameAscending": "",
                    "isNameDescending": "",
                    "count":""
                }
            }
        }
    }

    let apiUrl = apiConfig.treasurecontent;
    callPostAPI(apiUrl, requestJson,'form').then(function (resp) {
        if (resp.statusCode == 200) {
            var response = resp.responseJson.blogList;
            rendertreasurecards(response,identifier);
        }
    }).catch(function (err) {
        console.error(err);
    });
}