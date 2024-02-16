import { generateGetPolicyDetailsIdhRequest } from './biz';

/* get customer Details API Call */
export function callGetPolicyDetailsIdhApi() {
    return new Promise(function (resolve, reject) {
        var requestData = generateGetPolicyDetailsIdhRequest();

        var requestJson = {
            "requestJson": { "getPolicyDetailsReq": requestData },
            "headerJson": {
                "Authorization": "Basic QVBJX1BPUlRBTDphcGlwb3J0YWxAMTIz",
                "encryptedIsFalse": "true"
            }
        }

        let apiUrl = apiConfig.getPolicyDetailsIdh;
        
        callPostAPI(apiUrl, requestJson).then(function (resp) {
            if (resp.statusCode == 200 && resp.responseJson.Status == 'success' && !resp.responseJson.errorMessage) {
                var response = resp.responseJson.getPolicyDetailsResponse.policyDetails[0];
                resolve(response);             
            } else {
                reject(resp.responseJson.errorMessage);              
            }
        }).catch(function (err) {
            console.error(err);
        });
    })
}