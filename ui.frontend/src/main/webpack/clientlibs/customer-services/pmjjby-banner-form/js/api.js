import { generateSurrenderFormRequest } from "./biz";

export function callGetFSurrenderForm() {
    return new Promise(function (resolve, reject) {
        var requestData = generateSurrenderFormRequest();

        var requestJson = {
            "requestJson": { "data": requestData },
        };

        let apiUrl = apiConfig.surrenderFormDownload;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && resp.responseJson.header.responseMessage == 'SUCCESS' && !resp.responseJson.errorMessage) {
                var response = resp.responseJson.response;
                resolve(response);
            } else {
                reject(resp.responseJson.errorMessage);
            }
        }).catch(function (err) {
            console.error(err);
        });
    });
}
