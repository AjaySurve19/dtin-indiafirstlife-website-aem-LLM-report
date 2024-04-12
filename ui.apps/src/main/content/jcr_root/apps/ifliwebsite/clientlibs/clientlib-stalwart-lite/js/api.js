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
                if (document.querySelector('.iflloader-section') != "") {
                    if (document.querySelector('.iflloader-section').style.display == 'block') {
                        document.querySelector('.iflloader-section').style.display = "none";
                    }
                    if (document.querySelector(".apierror") != null) { 
                        document.querySelector(".apierror").innerHTML = "Something went error";
                    }
                }
            });
    })
}

function callgraphqlAPI(requestObj) {
    return new Promise(function (resolve, reject) {
        var requestData = JSON.stringify(requestObj);
        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                let respObj = JSON.parse(this.responseText);
                return resolve(respObj);           
            } 
        });

        xhr.open("POST", "/content/cq:graphql/ifliwebsite/endpoint.json");
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.setRequestHeader("Authorization", "Basic YWRtaW46YWRtaW4=");
        xhr.send(requestData);
    }).catch(function (error) {
        return reject("Error")
    });
}