import { callClaimCenterPDF } from './api';
document.addEventListener('DOMContentLoaded', function () {
    callClaimCenterPDF();

});

document.querySelector('.download_claim_form_tab_orange .cmp-tabs__tablist').addEventListener('click', function() {
    callClaimCenterPDF();
});
