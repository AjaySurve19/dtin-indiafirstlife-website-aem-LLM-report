(function (_global) {
    var _apiConfig = (function (jsHelper) {
        if (exceptionUtility) {
            exceptionUtility.dependencyCheck([jsHelper], "API Config");
        }
        var apiConfig = {
            "tokenbasedapi":"/content/ifliwebsite/in/osgi_token.json",
            "mediacenter":"/api/assets/ifliwebsite/in/en/pdf.json",
            "claimCenterPDF": "/api/assets/",
            "apipdfDetail":"/content/ifliwebsite/in/fetchassets.json",
            "tokenization":ocdObj['tyk_ndp_apiDomain']+"/api_sf_tokenization/oauth/token",
            "leadCreation":ocdObj['tyk_ndp_apiDomain']+"/api_leadcreation_crm_sf/",
            "createcase_sf":ocdObj['tyk_ndp_apiDomain']+"/api_createcase_sf/",
            "tokenizationGetCustomerDetails":ocdObj['tyk_ndp_apiDomain']+"/getcustomerdetails/oauth/token/",
            "getCustomerDetails":ocdObj['tyk_ndp_apiDomain']+"/getcustomerdetails/",
            "podcastSearch": "/content/ifliwebsite/in/podcast.json",
            "viewCount":"/content/ifliwebsite/in/viewcount.json",
            "getPolicyDetailsIdh":ocdObj['tyk_ndp_apiDomain']+"/api_getpolicydetails_idh/",
            "otpTokenApi":ocdObj['tyk_ndp_apiDomain']+"/api_darapi_tokengenerate/oauth/token/",
            "generateOtpApi":ocdObj['tyk_ndp_apiDomain']+"/api_generic_otpgenerate_module_token/",
            "validateOtpApi":ocdObj['tyk_ndp_apiDomain']+"/api_generic_otpvalidate_module_token/",
            "tokenizationGetUnclaimAmount":ocdObj['tyk_ndp_apiDomain']+"/website_data/oauth/token",
            "getUnclaimAmount":ocdObj['tyk_ndp_apiDomain']+"/website_data/unclaimAmountV2",
            "surrenderFormDownload":ocdObj['tyk_ndp_apiDomain']+"/oms_generatereport/",
            "treasurecontent":"/content/ifliwebsite/in/treasurecontent.json",
            "blogs":"/content/ifliwebsite/in/blogs.json",
            "applicationNo":"https://apig.indiafirstlife.com/api_getpolicydetails_idh/",
            "emailMobile": ocdObj['tyk_ndp_apiDomain']+"/getcustomerdetails/",
            "fundhistory":ocdObj['tyk_ndp_apiDomain']+"/website_data/getFundDetails",
            "trackPtsData": "https://apig.indiafirstlife.com/api_trackcfr_ptsdata/",
            "darapitoken":ocdObj['tyk_ndp_apiDomain']+"/api_darapi_tokengenerate/oauth/token/",
            "track_claim_status":ocdObj['tyk_ndp_apiDomain']+"/api_track_claim_status_token/",
            "omnitoken": ocdObj['tyk_ndp_apiDomain']+"/buyonlineoauth/oauth/token/",
            "omniupload":ocdObj['tyk_ndp_apiDomain']+"/buyonline_uploaddoc/",
            "leadCreation":ocdObj['tyk_ndp_apiDomain']+"/api_leadcreation_crm_sf/",
            "loanpdf":ocdObj['tyk_ndp_apiDomain']+"/website_data/downloadPDF",
            "searchResult": "/content/ifl-commons-dev/api/search.json",
            "applicationStatus": "https://apig.indiafirstlife.com/api_policy_status/",
            "etermLead": ocdObj['tyk_ndp_apiDomain'] + "/api_etermcrm_leadcreation_sf/",
            "onlineLead": ocdObj['tyk_ndp_apiDomain']+"/api_onlineleadcreation_sf/",
            "commoncoi": "https://apig.indiafirstlife.com/api_coi_generic/",
            "getPolicyDetailsNDP": ocdObj['tyk_ndp_apiDomain'] + "/getpolicydetail/",
            "loanAgianstPolicy": ocdObj['tyk_ndp_apiDomain'] + "/website_data/loan-agianst-policy",
            "genericCommunication": ocdObj['tyk_ndp_apiDomain'] + "/website_data/genericCommunication",
            "goalsLead" : ocdObj['tyk_ndp_apiDomain'] + "/buyonlineoauth/stages/basic-details",
            "grp_pdf": ocdObj['tyk_ndp_apiDomain'] + "/website_data/uploadGrpSurrenderForm",
            "nongrp_pdf": ocdObj['tyk_ndp_apiDomain'] + "/website_data/uploadSurrenderForm",
            "omiuploadDoc": ocdObj['tyk_ndp_apiDomain'] + "/buyonlineoauth/service/bpm-upload-omnidoc",
            "getsimplifycfrToken": ocdObj['tyk_ndp_apiDomain'] + "getsimplifycfr/oauth/token/",
            "getsimplifycfr": ocdObj['tyk_ndp_apiDomain'] + "/getsimplifycfr/",
            "cfrCodeDetails": ocdObj['tyk_ndp_apiDomain'] + "/website_data/cfrMasterDetails",
            "qrBranchDetails": ocdObj['tyk_ndp_apiDomain'] + "/api_fetchqrbranchdetails/",
            "getQrCodeMasterDetails": ocdObj['tyk_ndp_apiDomain'] + "/website_data/getQrCodeMasterDetails",
            "lmsLeadCreation": ocdObj['tyk_ndp_apiDomain'] + "/api_lmsleadcreation/",
            "gettrackclaimdata": ocdObj['tyk_ndp_apiDomain'] + "/gettrackclaimdata/",
            "getGroupCoiDetails": ocdObj['tyk_ndp_apiDomain'] + "/getgroupcoidetails/",
            "coiWebHooks": ocdObj['tyk_ndp_apiDomain'] + "/website_data/getFciWebhookDetails",
            "newsletterFormData": ocdObj['tyk_ndp_apiDomain'] + "/website_data/saveNewsLetterData",
            "npsCsvUpload": "/content/ifliwebsite/in/npscsvservlet.json",
            "giftCityToken": ocdObj['tyk_ndp_apiDomain'] + "/iflcpoauth/oauth/token/",
            "giftCityGetOtp": ocdObj['tyk_ndp_apiDomain'] + "/iflcpoauth/getOTPForNRI",
            "giftCityVarifyOtp": ocdObj['tyk_ndp_apiDomain'] + "/iflcpoauth/verifyOtpNRI",
            "giftCityPolicyDetails": ocdObj['tyk_ndp_apiDomain'] + "/iflcpoauth/getPolicyDetailsNRI",
            "leadCreateAuth":ocdObj['tyk_ndp_apiDomain']+"/website_data/oauth/token",
            "leadCreateApi":ocdObj['tyk_ndp_apiDomain']+"/website_data/createLead",
            "etermleadCreateAuth":ocdObj['tyk_ndp_apiDomain']+"/buyonlineoauth/oauth/token/",
            "etermleadCreateApi":ocdObj['tyk_ndp_apiDomain']+"/buyonlineoauth/service/createLead",
            "saveFeedbackForm": ocdObj['tyk_ndp_apiDomain'] + "/website_data/saveFeedbackForm",
            "sendQuizAttemptedQuestion": ocdObj['tyk_ndp_apiDomain'] + "/website_data/findQuizScore",

        }
        return {
            apiConfig: apiConfig,
        };
    })(_global.jsHelper);
    _global.jsHelper.defineReadOnlyObjProp(_global, 'apiConfig', _apiConfig.apiConfig);
})(window || this || {});

/*******************************************API Config Module - End******************************************************/