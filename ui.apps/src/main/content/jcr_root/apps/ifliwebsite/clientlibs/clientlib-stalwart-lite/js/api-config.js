(function (_global) {
    var _apiConfig = (function (jsHelper) {
        if (exceptionUtility) {
            exceptionUtility.dependencyCheck([jsHelper], "API Config");
        }
        var apiConfig = {
            "mediacenter":"/api/assets/ifliwebsite/in/en/pdf.json",
            "claimCenterPDF": "/api/assets/",
            "apipdfDetail":"/content/ifliwebsite/in/fetchassets.json",
            "tokenization":"https://uatgcpapi.indiafirstlife.com/api_sf_tokenization/oauth/token",
            "leadCreation":"https://uatgcpapi.indiafirstlife.com/api_leadcreation_crm_sf/",
            "createcase_sf":"https://uatgcpapi.indiafirstlife.com/api_createcase_sf/",
            "tokenizationGetCustomerDetails":"https://uatgcpapi.indiafirstlife.com/getcustomerdetails/oauth/token/",
            "getCustomerDetails":"https://uatgcpapi.indiafirstlife.com/getcustomerdetails/",
            "podcastSearch": "/content/ifliwebsite/in/podcast.json",
            "viewCount":"/content/ifliwebsite/in/viewcount.json",
            "getPolicyDetailsIdh":"https://uatgcpapi.indiafirstlife.com/api_getpolicydetails_idh/",
            "otpTokenApi":"https://uatgcpapi.indiafirstlife.com/api_darapi_tokengenerate/oauth/token/",
            "generateOtpApi":"https://uatgcpapi.indiafirstlife.com/api_generic_otpgenerate_module_token/",
            "validateOtpApi":"https://uatgcpapi.indiafirstlife.com/api_generic_otpvalidate_module_token/",
            "tokenizationGetUnclaimAmount":"https://uatgcpapi.indiafirstlife.com/website_data/oauth/token",
            "getUnclaimAmount":"https://uatgcpapi.indiafirstlife.com/website_data/unclaimAmount",
            "surrenderFormDownload": "https://uatgcpapi.indiafirstlife.com/oms_generatereport/",
            "treasurecontent":"/content/ifliwebsite/in/treasurecontent.json",
            "blogs":"/content/ifliwebsite/in/blogs.json",
            "applicationNo":"https://apig.indiafirstlife.com/api_getpolicydetails_idh/",
            "emailMobile": "https://uatgcpapi.indiafirstlife.com/getcustomerdetails/",
            "fundhistory":"https://uatgcpapi.indiafirstlife.com/website_data/getFundDetails",
            "trackPtsData": "https://apig.indiafirstlife.com/api_trackcfr_ptsdata/",
            "darapitoken": "https://uatgcpapi.indiafirstlife.com/api_darapi_tokengenerate/oauth/token/",
            "track_claim_status": "https://uatgcpapi.indiafirstlife.com/api_track_claim_status_token/",
            "omnitoken": "https://uatgcpapi.indiafirstlife.com/buyonlineoauth/oauth/token/",
            "omniupload":"https://uatgcpapi.indiafirstlife.com/buyonline_uploaddoc/",
            "leadCreation": "https://uatgcpapi.indiafirstlife.com/api_leadcreation_crm_sf/",
            "loanpdf":"https://uatgcpapi.indiafirstlife.com/website_data/downloadPDF",
            "searchResult": "/content/ifl-commons-dev/api/search.json",
            "applicationStatus": "https://apig.indiafirstlife.com/api_policy_status/",
        }
        return {
            apiConfig: apiConfig,
        };
    })(_global.jsHelper);
    _global.jsHelper.defineReadOnlyObjProp(_global, 'apiConfig', _apiConfig.apiConfig);
})(window || this || {});

/*******************************************API Config Module - End******************************************************/