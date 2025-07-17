import { gatherFeedbackDataInObject, gatherQuizQuestionsDataInObject } from "./quiz-main-popup";

export function callTokenization() {
  return new Promise(function (resolve, reject) {
    let apiUrl = apiConfig.tokenbasedapi;
    var data = new FormData();
    data.append("siteidentifier", "WebsiteToken");
    var xhr = new XMLHttpRequest();
    xhr.addEventListener("readystatechange", function () {
      if (this.readyState === 4) {
        var access_token = JSON.parse(this.responseText).access_token;
        resolve(access_token);
      }
    });
    xhr.open("POST", apiUrl);
    xhr.send(data);
  }).catch(function (error) {
    console.error("Error in callTokenizationGetCustomerDetails:", error);
    reject(error);
  });
}

export function sendFeedbackFormApi(access_token) {
  return new Promise(function (resolve, reject) {
    var requestData = gatherFeedbackDataInObject();
    var requestJson = {
      requestJson: {
        data: aes.encrypt(secretKey, JSON.stringify(requestData)),
      },
      headerJson: {
        Authorization: "Bearer " + access_token,
        "Content-Type": "application/json",
      },
    };
    let apiUrl = apiConfig.saveFeedbackForm;
    callPostAPI(apiUrl, requestJson)
      .then(function (resp) {
        if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
          var response = resp.responseJson;
          resolve(response);
        } else {
          reject(resp.responseJson.errorMessage);
        }
      })
      .catch(function (err) {
        console.error(err);
        reject("API call failed.");
      });
  });
}


export function sendQuizResult(access_token) {
  return new Promise(function (resolve, reject) {
    var requestData = gatherQuizQuestionsDataInObject();
    var requestJson = {
      requestJson: {
        data: aes.encrypt(secretKey, JSON.stringify(requestData)),
      },
      headerJson: {
        Authorization: "Bearer " + access_token,
        "Content-Type": "application/json",
      },
    };
    let apiUrl = apiConfig.sendQuizAttemptedQuestion;
    callPostAPI(apiUrl, requestJson)
      .then(function (resp) {
        if (resp.statusCode == 200 && !resp.responseJson.errorMessage) {
          var response = resp.responseJson;
          resolve(response);
        } else {
          reject(resp.responseJson.errorMessage);
        }
      })
      .catch(function (err) {
        console.error(err);
        reject("API call failed.");
      });
  });
}