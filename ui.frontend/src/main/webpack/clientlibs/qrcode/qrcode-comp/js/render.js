export function renderDropdown(qrBranchJson, branchCodeDetails) {
    // console.log(qrBranchJson);

    let dropdownEle = document.querySelector('.qrcode-form .staffDropdown .dropdown-content');
    dropdownEle.innerHTML = ""
    qrBranchJson.forEach(function (qrBranchItem) {
        dropdownEle.innerHTML += htmlDropdown(qrBranchItem, branchCodeDetails);
    })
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
    Array.from($('.dropdown_container.qrcodeform-dropdown:visible li')).forEach(function (eleLi) {
        $(eleLi).on('click', function (event) {
            let curTarget = event.target.closest('li');
            if ($(curTarget).attr('data-value').toLowerCase() == 'select') {
                $(curTarget).parents('.dropdown_container.qrcodeform-dropdown').next().addClass('dsp-block');
                $(curTarget).parents('.dropdown_container.qrcodeform-dropdown').next().text('This field is required');
                $(curTarget).parents('.dropdown_container.qrcodeform-dropdown').addClass('error-active');
            } else {
                $(curTarget).parents('.dropdown_container.qrcodeform-dropdown').next().addClass('dsp-none');
                $(curTarget).parents('.dropdown_container.qrcodeform-dropdown').next().text('');
                $(curTarget).parents('.dropdown_container.qrcodeform-dropdown').removeClass('error-active');
            }
        })
    })
}


function htmlDropdown(data, branchCodeDetails) {

    let html = `<li data-value="${data.spName ? data.spName : data.lgName}" data-lgcode="${data.lgCode}" data-bmcode="${branchCodeDetails.bmCode}" data-spcode="${data.spCode}" data-channelcode="${data.channelCode}" data-bdmagentcode="${data.bdmAgentCode}" data-branchcode="${branchCodeDetails.branchCode}"><a data-value="${data.spName ? data.spName : data.lgName}">${data.spName ? data.spName : data.lgName}</a></li>`
    return html;
}