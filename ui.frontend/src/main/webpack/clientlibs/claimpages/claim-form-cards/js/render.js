export function ClaimFormHtmlTemplate(loopCard) {
    document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tabpanel--active .claimCenterWrapper_pdf').innerHTML = "";
    loopCard.forEach(function (renderEle) {
        document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tabpanel--active .claimCenterWrapper_pdf').innerHTML += renderCenterPdfCard(renderEle);
    });
}

function renderCenterPdfCard(pdfData) {
    console.log(pdfData);
    let pdfLink = pdfData.links[0].href.replace('.json', '');

    var centerPdfCardHTML = '<div class="card_wrapper">' +
        '                       <a href=' + pdfLink + ' target="_blank">' +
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