export function renderDropdown(qrBranchJson) {
    // console.log(qrBranchJson);
    let dropdownEle = document.querySelector('.qrcode-form .staffDropdown .dropdown-content');
    dropdownEle.innerHTML= ""
    qrBranchJson.forEach(function (qrBranchItem) {
        console.log(qrBranchItem);
        dropdownEle.innerHTML += htmlDropdown(qrBranchItem);
    })
}


// qrBranchJson = {
//     "qrBranchList": [
//         {
//             "branchName": "AGIRIPALLI",
//             "lgCode": "A0007799",
//             "lgName": "RAMESH P",
//             "spCode": "B0075239",
//             "spName": "KHEMLAL BHARATI",
//             "channelCode": "BANCA SOUTH",
//             "bdmAgentCode": "1001712",
//             "bdmAgentName": "SIVA KAMATHAM"
//         },
//         {
//             "branchName": "AGIRIPALLI",
//             "lgCode": "A0011950",
//             "lgName": "R JAMALAIAH",
//             "spCode": "B0075239",
//             "spName": "KHEMLAL BHARATI",
//             "channelCode": "BANCA SOUTH",
//             "bdmAgentCode": "1001712",
//             "bdmAgentName": "SIVA KAMATHAM"
//         },
//         {
//             "branchName": "AGIRIPALLI",
//             "lgCode": "A0012203",
//             "lgName": "JHANSI CH",
//             "spCode": "B0075239",
//             "spName": "KHEMLAL BHARATI",
//             "channelCode": "BANCA SOUTH",
//             "bdmAgentCode": "1001712",
//             "bdmAgentName": "SIVA KAMATHAM"
//         },
//         {
//             "branchName": "AGIRIPALLI",
//             "lgCode": "A0012601",
//             "lgName": "SATYANARAYANA N",
//             "spCode": "B0075239",
//             "spName": "KHEMLAL BHARATI",
//             "channelCode": "BANCA SOUTH",
//             "bdmAgentCode": "1001712",
//             "bdmAgentName": "SIVA KAMATHAM"
//         },
//         {
//             "branchName": "AGIRIPALLI",
//             "lgCode": "A0019818",
//             "lgName": "RAVINDRA I",
//             "spCode": "B0075239",
//             "spName": "KHEMLAL BHARATI",
//             "channelCode": "BANCA SOUTH",
//             "bdmAgentCode": "1001712",
//             "bdmAgentName": "SIVA KAMATHAM"
//         },
//         {
//             "branchName": "AGIRIPALLI",
//             "lgCode": "A0020616",
//             "lgName": "DEKOLLU ADI",
//             "spCode": "B0075239",
//             "spName": "KHEMLAL BHARATI",
//             "channelCode": "BANCA SOUTH",
//             "bdmAgentCode": "1001712",
//             "bdmAgentName": "SIVA KAMATHAM"
//         },
//         {
//             "branchName": "AGIRIPALLI",
//             "lgCode": "A0032079",
//             "lgName": "RATNALAL KANCHARLA",
//             "spCode": "B0075239",
//             "spName": "KHEMLAL BHARATI",
//             "channelCode": "BANCA SOUTH",
//             "bdmAgentCode": "1001712",
//             "bdmAgentName": "SIVA KAMATHAM"
//         }
//     ]
// }
// document.addEventListener('DOMContentLoaded', function () {
//     renderDropdown(qrBranchJson.qrBranchList)
// })

function htmlDropdown(data) {

    let html = `<li data-value="${data.spName ? data.spName : data.lgName}" data-lgCode="${data.lgCode}" data-spCode="${data.spCode}" data-channelCode="${data.channelCode}"><a data-value="${data.spName ? data.spName : data.lgName}">${data.spName ? data.spName : data.lgName}</a></li>`
    return html;
}