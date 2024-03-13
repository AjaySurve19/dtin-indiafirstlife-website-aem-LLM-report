import { generateSurrenderFormRequest } from "./biz";

export function callGetFSurrenderForm() {
    return new Promise(function (resolve, reject) {
        var requestData = generateSurrenderFormRequest();

        // if (document.querySelector('.iflloader-section') != "") {
        //     document.querySelector('.iflloader-section').style.display = "block";
  
        //   }
        var requestJson = {
            "requestJson": requestData,
            "headerJson": {
                "Authorization": "Basic T01TOm9tc0AxMjM="
            }
        };

        let apiUrl = apiConfig.surrenderFormDownload;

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
