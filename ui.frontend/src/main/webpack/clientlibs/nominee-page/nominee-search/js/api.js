import { generateSearchResultRequest } from "./biz";

export function callGetSearchResultApi(inputValue) {
    return new Promise(function (resolve, reject) {
        var requestData = generateSearchResultRequest(inputValue);

        var requestJson = {
            "requestJson": requestData,
        };

        let apiUrl = apiConfig.searchResult;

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