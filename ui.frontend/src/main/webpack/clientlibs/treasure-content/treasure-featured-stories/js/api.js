import { rendertreasurecards } from "./render";

export function treasureapi(identifier) {

    var requestJson = {
        "requestJson": {
            "data":
            {
                "data": {
                    "path": "/content/ifliwebsite/in/en/treasure-content/science-and-wellbeing",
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