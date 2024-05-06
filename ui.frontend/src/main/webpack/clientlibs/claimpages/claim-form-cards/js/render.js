import { cardAnalyticsCall } from '../js/analytics';

export function ClaimFormHtmlTemplate(loopCard, searchBtnClick) {
    var claimCenterPdfWrapper = document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tabpanel--active');
    if (claimCenterPdfWrapper != null) {
        claimCenterPdfWrapper.querySelector('.claimCenterWrapper_pdf').innerHTML = "";
    } else { 
        claimCenterPdfWrapper = document.querySelector(".download_claim_form_container");
        document.querySelector('.claimCenterWrapper_pdf').innerHTML = "";
    }
    loopCard.forEach(function (renderEle) {
        var categoryValue = claimCenterPdfWrapper.querySelector('.search_section .selectedText').textContent.trim();
        categoryValue = categoryValue.toLowerCase();
        var catValPdf = renderEle.properties.metadata.hasOwnProperty('cat') ? renderEle.properties.metadata.cat.toLowerCase() : "";
        var categoryFlag = categoryValue == catValPdf ? true : false;

        if (searchBtnClick) {
            callRenderCardOnSearch(renderEle, categoryFlag);
        } else {
            if (categoryFlag) {
                claimCenterPdfWrapper.querySelector('.claimCenterWrapper_pdf').innerHTML += renderCenterPdfCard(renderEle);
            }
        }

    });

    if (claimCenterPdfWrapper.querySelectorAll('.claimCenterWrapper_pdf .card_wrapper').length == 0) {
        claimCenterPdfWrapper.querySelector('.claimCenterWrapper_pdf').innerHTML = '<p>No records found</p>';
    }
    cardAnalyticsCall();
}

/* Call renderCenterPdfCard on search Button Click Start */
function callRenderCardOnSearch(renderEle, categoryFlag) {
    var claimCenterPdfWrapper = document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tabpanel--active');
    if (claimCenterPdfWrapper == null) { 
        claimCenterPdfWrapper = document.querySelector(".download_claim_form_container");
    }
    var serachText = claimCenterPdfWrapper.querySelector('.search_section .search_wrapper input').value.trim();
    var cardDescription = renderEle.properties.metadata.hasOwnProperty('desc') ? renderEle.properties.metadata.desc.toLowerCase() : "";
    var cardHeading = renderEle.properties.metadata.hasOwnProperty('heading') ? renderEle.properties.metadata.heading.toLowerCase() : "";
    const serachTextArray = serachText.split(" ");
    var searchTextPdf;
    serachTextArray.forEach(function (word) {
        searchTextPdf = (cardDescription).includes(word.toLowerCase()) || (cardHeading).includes(word.toLowerCase());
    });
    if (categoryFlag && searchTextPdf) {
        claimCenterPdfWrapper.querySelector('.claimCenterWrapper_pdf').innerHTML += renderCenterPdfCard(renderEle);
    }
}
/* Call renderCenterPdfCard on search Button Click End */

/* render Center Pdf Card Start */
function renderCenterPdfCard(pdfData) {

    let pdfLink = pdfData.links[0].href.replace('/api/assets/', '/content/dam/').replace('.json', '');

    var centerPdfCardHTML = '<div class="card_wrapper">' +
        '                       <a href="' + pdfLink + '.coredownload.inline.pdf" target="_blank">' +
        '                           <div class="card">' +
        '                               <div class="card_heading_download">' +
        '                                   <h2>' + (pdfData.properties.metadata.hasOwnProperty('heading') ? pdfData.properties.metadata.heading : "") + '</h2>' +
        '                                   <div class="img_wrap">' +
        '                                       <img src="/content/dam/ifliwebsite/customer-service/icons/download-icon.svg" alt="">' +
        '                                   </div>' +
        '                               </div>';

    if (pdfData.properties.metadata.hasOwnProperty('desc')) {
        centerPdfCardHTML += '<div class="card_description">' +
            '                           <p>' +  pdfData.properties.metadata.desc + '</p>' +
            '                  </div>'
    }

    centerPdfCardHTML += '</div>' +
        '                       </a>' +
        '                 </div>';

    return centerPdfCardHTML;
}
/* render Center Pdf Card End */