(function (_global) {
    var _apiConfig = (function (jsHelper) {
        if (exceptionUtility) {
            exceptionUtility.dependencyCheck([jsHelper], "API Config");
        }
        var apiConfig = {
            "mediacenter":"/api/assets/ifliwebsite/in/en/pdf.json"
        }
        return {
            apiConfig: apiConfig,
        };
    })(_global.jsHelper);
    _global.jsHelper.defineReadOnlyObjProp(_global, 'apiConfig', _apiConfig.apiConfig);
})(window || this || {});

/*******************************************API Config Module - End******************************************************/