import { ClaimFormHtmlTemplate } from './render';

export function callClaimCenterPdfAPI(seacrchClick){
    var requestObj = {};

    const activeTab = document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tabpanel--active');

    if (activeTab != null) {
        if (activeTab.querySelector(".download_claim_wrapper .pdf_folder_path") != null) {
            let centerPdfPath = activeTab.querySelector(".download_claim_wrapper .pdf_folder_path").value;
            const pathArray = centerPdfPath.split("/");
            const newPath = pathArray.slice(3).join("/");

            let apiUrl = apiConfig.claimCenterPDF + newPath + '.json' + '?limit=9999';
            callGetAPI(apiUrl, requestObj).then(function (response) {
                var getResponseData = response.responseJson.entities;
                ClaimFormHtmlTemplate(getResponseData, seacrchClick);
            }).catch(function (error) {
                console.error(error);
            })
        }
    } else { 
        if (document.querySelector(".download_claim_wrapper .pdf_folder_path") != null) {
            let centerPdfPath = document.querySelector(".download_claim_wrapper .pdf_folder_path").value;
            const pathArray = centerPdfPath.split("/");
            const newPath = pathArray.slice(3).join("/");

            let apiUrl = apiConfig.claimCenterPDF + newPath + '.json' + '?limit=9999';
            callGetAPI(apiUrl, requestObj).then(function (response) {
                var getResponseData = response.responseJson.entities;
                ClaimFormHtmlTemplate(getResponseData, seacrchClick);
            }).catch(function (error) {
                console.error(error);
            })
        }
    }
}