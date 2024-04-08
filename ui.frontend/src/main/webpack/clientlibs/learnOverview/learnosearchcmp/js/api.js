import { searchReqObj } from "./biz";

export function callGetSearchApiCallBlogs(currentElement) {
    return new Promise(function (resolve, reject) {
        let apiUrl = apiConfig.blogs;
        var requestData = searchReqObj(currentElement);

        var requestJson = {
            "requestJson": requestData,
        };

        callPostAPI(apiUrl, requestJson, "form").then(function (resp) {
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
