import { searchReqObj } from "./biz";

export function callGetSearchApiCallBlogs() {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.blogs;
        var requestData = searchReqObj();

        var requestJson = {
            "requestJson": requestData,
            "headerJson": {
                "Authorization": "Basic T01TOm9tc0AxMjM="
            }
        };

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                var response = resp.responseJson;
                resolve(response);
            } else {
                reject(resp.responseJson);
            }
        }).catch(function (err) {
            console.error(err);
        });
    });
}
