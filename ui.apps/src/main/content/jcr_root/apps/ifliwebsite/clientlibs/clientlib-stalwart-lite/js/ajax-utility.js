(function (_global) {
    var _ajaxUtility = (function (jsHelper) {
        var ajaxUtilityObj = {};
        if (exceptionUtility) {
            exceptionUtility.dependencyCheck([jsHelper], "AJAX Utility");
        }
        function postAjax(success, failure, url, data, headers) {
            var xmlhttp = new XMLHttpRequest();   // new HttpRequest instance 
            xmlhttp.timeout = 300000;
            xmlhttp.open("POST", url, true);
            if (headers && jsHelper.isObject(headers)) {
                Object.keys(headers).forEach(function (key) {
                    xmlhttp.setRequestHeader(key, headers[key]);
                });
            }
            xmlhttp.onreadystatechange = function () {
                if (this.readyState == 4 && this.status == 200 || this.status == 201) {
                    if (jsHelper.isFunc(success)) {
                        try {
                            var response = JSON.parse(this.responseText).responseJson ? JSON.parse(this.responseText) : {
                                "responseJson": JSON.parse(this.responseText),
                                "statusCode": this.status
                            }
                            success(JSON.stringify(response));
                        } catch (error) {
                            success({ "success": true, "statusCode": this.status });
                        }
                    }
                } else if (this.readyState == 4 && this.status != 200) {
                    if (jsHelper.isFunc(failure)) {
                        failure(this.responseText);
                    }
                }
            };
            xmlhttp.onerror = function () {
                if (jsHelper.isFunc(failure)) {
                    failure(this.responseText);
                }
            }
            xmlhttp.send(data);
            return xmlhttp;
        }

        function putAjax(success, failure, url, data, headers) {
            var xmlhttp = new XMLHttpRequest();   // new HttpRequest instance 
            xmlhttp.timeout = 300000;
            xmlhttp.open("PUT", url, true);
            if (headers && jsHelper.isObject(headers)) {
                Object.keys(headers).forEach(function (key) {
                    xmlhttp.setRequestHeader(key, headers[key]);
                });
            }
            xmlhttp.onreadystatechange = function () {
                if (this.readyState == 4 && this.status == 200 || this.status == 201) {
                    if (jsHelper.isFunc(success)) {
                        try {
                            var response = JSON.parse(this.responseText).responseJson ? JSON.parse(this.responseText) : {
                                "responseJson": JSON.parse(this.responseText),
                                "statusCode": this.status
                            }
                            success(JSON.stringify(response));
                        } catch (error) {
                            success({ "success": true, "statusCode": this.status });
                        }
                    }
                } else if (this.readyState == 4 && this.status != 200) {
                    if (jsHelper.isFunc(failure)) {
                        failure(this.responseText);
                    }
                }
            };
            xmlhttp.onerror = function () {
                if (jsHelper.isFunc(failure)) {
                    failure(this.responseText);
                }
            }
            xmlhttp.send(data);
            return xmlhttp;
        }

        function getAjax(success, failure, url, data, headers) {
            var xmlhttp = new XMLHttpRequest();   // new HttpRequest instance 
            xmlhttp.timeout = 300000;
            xmlhttp.open("GET", url, true);
            if (headers && jsHelper.isObject(headers)) {
                Object.keys(headers).forEach(function (key) {
                    xmlhttp.setRequestHeader(key, headers[key]);
                });
            }
            xmlhttp.onreadystatechange = function () {
                if (this.readyState == 4 && this.status == 200) {
                    if (jsHelper.isFunc(success)) {
                        // success(this.responseText);
                        try {
                            var response = JSON.parse(this.responseText).responseJson ? JSON.parse(this.responseText) : {
                                "responseJson": JSON.parse(this.responseText),
                                "statusCode": this.status
                            }
                            success(JSON.stringify(response));
                        } catch (error) {
                            success({ "success": true, "statusCode": this.status });
                        }
                    }
                } else if (this.readyState == 4 && this.status != 200) {
                    if (jsHelper.isFunc(failure)) {
                        failure(this.responseText);
                    }
                }
            };
            xmlhttp.onerror = function () {
                if (jsHelper.isFunc(failure)) {
                    failure(this.responseText);
                }
            }
            xmlhttp.send(data);
            return xmlhttp;
        }

        var postJson = function postAjaxJson(url, data, requestType) {
            if (!jsHelper.isObj(data)) {
                throw new Error("Request Data not defined!");
            }
            if (!jsHelper.isObj(data.headerJson)) {
                data.headerJson = {};
            }
            if (requestType == "form") {    
                var formData = new FormData();
                Object.keys(data.requestJson).forEach(function (key) {
                    formData.append(key, JSON.stringify(data.requestJson[key]));
                })
                data["requestJson"] = formData;
            } else {
                data.requestJson = JSON.stringify(data.requestJson);
                data.headerJson["Content-Type"] = "application/json";
            }

            return new Promise(function (resolve, reject) {
                var success = function (response) {
                    resolve(response);
                }
                var failure = function (error) {
                    reject(error);
                }
                postAjax(success, failure, url, data.requestJson, data.headerJson);
            });
        }
        ajaxUtilityObj.postJson = postJson;

        var putJson = function putAjaxJson(url, data, requestType) {
            if (!jsHelper.isObj(data)) {
                throw new Error("Request Data not defined!");
            }
            if (!jsHelper.isObj(data.headerJson)) {
                data.headerJson = {};
            }

            if (requestType == "form") {
                var formData = new FormData();
                formData.append("data", JSON.stringify(data));
                data = formData;
            } else {
                data = JSON.stringify(data);
                data.headerJson["Content-Type"] = "application/json";
            }

            return new Promise(function (resolve, reject) {
                var success = function (response) {
                    resolve(response);
                }
                var failure = function (error) {
                    reject(error);
                }
                putAjax(success, failure, url, data, headers);
            });
        }
        ajaxUtilityObj.putJson = putJson;

        var getJson = function getAjaxJson(url, data) {

            // if (jsHelper.isDef(data) && !jsHelper.isEmpObj(data.responseJson)) {
            if (jsHelper.isDef(data) && !jsHelper.isEmpObj(data.responseJson) == undefined) {
                var queryParams = Object.keys(data.responseJson).map(function (value) {
                    return value + '=' + data.responseJson[value]
                }).join('&');
                url += "?" + queryParams;
            }
            var formData = null;
            if (!jsHelper.isObj(data.headerJson)) {
                data.headerJson = {};
            }
            var headers = data.headerJson;
            return new Promise(function (resolve, reject) {
                var success = function (response) {
                    resolve(response);
                }
                var failure = function (error) {
                    reject(error);
                }
                getAjax(success, failure, url, formData, headers);
            });

        }
        ajaxUtilityObj.getJson = getJson;

        return jsHelper.freezeObj(ajaxUtilityObj);
    })(_global.jsHelper);
    _global.jsHelper.defineReadOnlyObjProp(_global, 'ajaxUtility', _ajaxUtility);
})(this);
/*******************************************AJAX Utility Module - End******************************************************/