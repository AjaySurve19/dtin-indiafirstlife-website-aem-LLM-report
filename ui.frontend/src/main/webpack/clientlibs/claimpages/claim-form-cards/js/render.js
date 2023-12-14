export function ClaimFormHtmlTemplate(loopCard, searchBtnClick) {
    document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tabpanel--active .claimCenterWrapper_pdf').innerHTML = "";
    loopCard.forEach(function (renderEle) {
        var categoryValue = document.querySelector(".download_claim_form_tab_orange .cmp-tabs__tabpanel--active .search_section .selectedText").textContent.trim();
        categoryValue = categoryValue.toLowerCase();
        var catValPdf = renderEle.properties.metadata.cat.toLowerCase();
        var categoryFlag = categoryValue == catValPdf ? true : false;

        if (searchBtnClick) {
            callRenderCardOnSearch(renderEle, categoryFlag);
        } else {
            if(categoryFlag){
                document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tabpanel--active .claimCenterWrapper_pdf').innerHTML += renderCenterPdfCard(renderEle);
            }
        }

    });
}

/* Call renderCenterPdfCard on search Button Click Start */
function callRenderCardOnSearch(renderEle, categoryFlag) {
    var serachText = document.querySelector(".download_claim_form_tab_orange .cmp-tabs__tabpanel--active .search_section .search_wrapper input").value.trim();
    var cardDescription = renderEle.properties.metadata.desc.toLowerCase();
    var cardHeading = renderEle.properties.metadata.heading.toLowerCase();
    const serachTextArray = serachText.split(" ");
    var searchTextPdf;
    serachTextArray.forEach(function (word) {
        searchTextPdf = (cardDescription).includes(word.toLowerCase()) || (cardHeading).includes(word.toLowerCase());        
    });
    if (categoryFlag && searchTextPdf) {
        document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tabpanel--active .claimCenterWrapper_pdf').innerHTML += renderCenterPdfCard(renderEle);
    }else{
        document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tabpanel--active .claimCenterWrapper_pdf').innerHTML = '<p>No records found</p>';
    }
}
/* Call renderCenterPdfCard on search Button Click End */

/* render Center Pdf Card Start */
function renderCenterPdfCard(pdfData) {
    console.log(pdfData);
    let pdfLink = pdfData.links[0].href.replace('/api/assets/', '/content/dam/').replace('.json', '');

    var centerPdfCardHTML = '<div class="card_wrapper">' +
        '                       <a href="' + pdfLink + '.coredownload.inline.pdf" target="_blank">' +
        '                           <div class="card">' +
        '                               <div class="card_heading_download">' +
        '                                   <h2>' + pdfData.properties.metadata.heading + '</h2>' +
        '                                   <div class="img_wrap">' +
        '                                       <img src="/content/dam/ifliwebsite/customer-service/icons/download-icon.svg" alt="">' +
        '                                   </div>' +
        '                               </div>' +
        '                               <div class="card_description">' +
        '                                   <p>' + pdfData.properties.metadata.desc + '</p>' +
        '                               </div>' +
        '                       </div>' +
        '                       </a>' +
        '                   </div>';
    return centerPdfCardHTML;
}
/* render Center Pdf Card End */