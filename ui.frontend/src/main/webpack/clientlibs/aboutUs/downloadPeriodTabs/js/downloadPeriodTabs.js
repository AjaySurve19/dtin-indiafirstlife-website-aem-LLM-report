// document.addEventListener('DOMContentLoaded', function () {
//     var requestObj = {
//         "headerJson": {
//             "Authorization":
//             {
//                 'Username': "admin",
//                 'Password': "admin",
//             },
//         }
//     }
//     callGetAPI(apiConfig.mediacenterPDF, requestObj).then(function (response) {
//         var getResponseData = response.responseJson.entities;
//         htmlTemplate(getResponseData);
//     }).catch(function (error) {
//         console.log(error);
//     })
// });

// function htmlTemplate(loopCard) {
//     loopCard.forEach(function (renderEle) {
//         document.getElementById('cardWrapper_pdf').innerHTML += renderPDFcard(renderEle);
//     });
// }

// function renderPDFcard(pdfData) {
//     console.log(pdfData);
//     let checkProfile = pdfData.properties.metadata.checkProfile ? 'dsp-none' : 'dsp-block';
//     let pdfLink = pdfData.links[0].href.replace('.json','');
//     var pdfCardHTML = '<a href='+pdfLink+' class="pdfCard_redirect" target="_blank" onclick="javascipt:window.open('+pdfLink+');">' +
//         '            <div class="pdfCards">' +
//         '                <div class="pdfCard_title">' +
//         '                    <span>' + pdfData.properties.metadata.pdfTitle + '</span>' +
//         '                </div>' +
//         '                <div class="pdfCard_date">' +
//         '                    <img class="avatar '+checkProfile+'" src="/content/dam/ifliwebsite/icons/downloadperiod-avatar.png" alt="img">' +
//         '                    <div class="pdfCard_date-info">' +
//         '                        <span class="date">' + pdfData.properties.metadata.pdfDate + '</span>' +
//         '                        <span class="uname">' + pdfData.properties.metadata.pdfName + '</span>' +
//         '                    </div>' +
//         '                </div>' +
//         '            </div>' +
//         '        </a>';
//     return pdfCardHTML;
// }