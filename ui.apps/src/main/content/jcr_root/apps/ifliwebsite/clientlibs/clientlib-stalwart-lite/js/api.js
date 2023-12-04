 function callGetAPI(url, data) {
    return new Promise(function (resolve, reject) {
        ajaxUtility.getJson(url, data)
            .then(function (response) {
                var response = JSON.parse(response);
                if (response.statusCode === 200) {

                    resolve(response)
                } else {
                    reject(response)
                }
            })
            .catch(function (error) {
                console.error(error);
            });
    })
}
 function callPostAPI(url, data, type) {
    return new Promise(function (resolve, reject) {
        ajaxUtility.postJson(url, data, type)
            .then(function (response) {
                var response = JSON.parse(response)
                if (response.statusCode === 200) {
                    resolve(response);
                } else {
                    reject("Error");
                }

            })
            .catch(function (error) {
                console.log(error);
            });
    })
}
