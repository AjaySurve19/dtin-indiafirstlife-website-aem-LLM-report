export function renderDropdown(qrBranchJson, branchCodeDetails) {
    // console.log(qrBranchJson);

    let dropdownEle = document.querySelector('.qrcode-form .staffDropdown .dropdown-content');
    dropdownEle.innerHTML = ""
    dropdownEle.innerHTML += htmlDropdown(qrBranchJson, branchCodeDetails);
    // qrBranchJson.forEach(function (qrBranchItem) {
    // })
    let staffName = document.querySelectorAll('.qrcode-form .staffDropdown li');
    staffName.forEach(function (eleLi) {
        eleLi.addEventListener('click', function (e) {
            let lgCode = this.dataset.lgcode;
            let spcode = this.dataset.spcode;
            let channelcode = this.dataset.channelcode;
            let bdmagentcode = this.dataset.bdmagentcode;
            let branchcode = this.dataset.branchcode;
            let bmcode = this.dataset.bmcode;
            let detailsObj = {
                lgCode: lgCode,
                spcode: spcode,
                channelcode: channelcode,
                bdmagentcode: bdmagentcode,
                branchcode: branchcode,
                bmcode: bmcode
            }
            this.parentElement.parentElement.querySelector('.selectedText').setAttribute('data-obj', JSON.stringify(detailsObj));
        })
    })
}


function htmlDropdown(data, branchCodeDetails) {

    let html = `<li data-value="${data.spName ? data.spName : data.lgName}" data-lgcode="${data.lgCode}" data-bmcode="${branchCodeDetails.bmCode}" data-spcode="${data.spCode}" data-channelcode="${data.channelCode}" data-bdmagentcode="${data.bdmAgentCode}" data-branchcode="${branchCodeDetails.branchCode}"><a data-value="${data.spName ? data.spName : data.lgName}">${data.spName ? data.spName : data.lgName}</a></li>`
    return html;
}