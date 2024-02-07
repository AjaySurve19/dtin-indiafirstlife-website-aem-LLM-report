import { generateGetPolicyDetailsIdhRequest } from './biz';
import { renderPolicyDetails } from './render';
/* get customer Details API Call */
export function callGetPolicyDetailsIdhApi() {

    var requestData = generateGetPolicyDetailsIdhRequest();

    var requestJson = {
        "requestJson": { "getPolicyDetailsReq": requestData },
        "headerJson": {
            "Authorization": "Basic QVBJX1BPUlRBTDphcGlwb3J0YWxAMTIz",
            "encryptedIsFalse":"true"
        }
    }

    let apiUrl = apiConfig.getPolicyDetailsIdh;
    let apiError = document.querySelector('.unclaimed-amount-container .getpolicydetails-error');
    callPostAPI(apiUrl, requestJson).then(function (resp) {
        
        if (resp.statusCode == 200 && resp.responseJson.Status == 'success' && !resp.responseJson.errorMessage) {
            var response = resp.responseJson.getPolicyDetailsResponse.policyDetails[0];        
            document.querySelector('.unclaimed-amount-policy-container').classList.remove('dsp-none');
            apiError.style.display = 'none';
            renderPolicyDetails(response);
        } else {
            if (resp.responseJson.errorMessage) {
                document.querySelector('.unclaimed-amount-policy-container').classList.add('dsp-none');
                apiError.textContent = resp.responseJson.errorMessage;
                apiError.style.display = 'block';
            }
            
        }
    }).catch(function (err) {
        console.error(err);
    });
}