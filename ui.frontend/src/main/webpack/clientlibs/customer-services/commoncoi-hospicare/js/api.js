import { generateSurrenderFormRequest } from "./biz";

export function callGetFSurrenderForm(queryReq) {
    return new Promise(function (resolve, reject) {
        var requestData = generateSurrenderFormRequest(queryReq);

        if (document.querySelector('.iflloader-section') != "") {
            document.querySelector('.iflloader-section').style.display = "block";
  
          }
        var requestJson = {
            "requestJson": requestData,
            "headerJson": {
                "Authorization": "Basic QVBJX1BPUlRBTDphcGlwb3J0YWxAMTIz"
            }
        };

        let apiUrl = apiConfig.commoncoi;

        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
                var response = resp.responseJson;
                resolve(response);
            } else {
                reject(resp);
            }
        }).catch(function (err) {
            console.error(err);
        });
    });
}
