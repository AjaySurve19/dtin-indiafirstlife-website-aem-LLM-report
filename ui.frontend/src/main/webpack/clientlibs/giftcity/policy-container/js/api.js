export function giftCityPolicyDetailsApi(access_token,email,policyNumber) {
    return new Promise(function (resolve, reject) {

        var requestData = 
{
    "header": [
        {
            "SOURCE": "BuyOnlinePortal",
            "DESTINATION": "IONE",
            "REFID": "123",
            "SERVICEID": "PolicyDetails"
        }
    ],
    "data": [
        {
            "POLICYNUMBER": `${policyNumber}`,
            "Emailid": `${email}`
        }
    ],
    "userLogData": {
        "appId": "001",
        "stepId": 1,
        "uniqueId": "91384910",
        "apiName": "Policy Details API"
    }
};
        var requestJson = {
            "requestJson":  {"data": aes.encrypt(secretKey,JSON.stringify(requestData))},
            "headerJson": {
                "TYK_Authorization": "Bearer " + access_token,
                "Content-Type": "application/json"
            }
        };

        let apiUrl = apiConfig.giftCityPolicyDetails;

        callPostAPI(apiUrl, requestJson)
            .then(function (resp) {
                if (resp.statusCode == 200) {
                    let decResp = JSON.parse(aes.decrypt(secretKey,resp.responseJson.response));
                    resolve(decResp);
                } else {
                    reject();
                }
            })
            .catch(function (err) {
                console.error(err);
                reject(err);
            });
    });

}