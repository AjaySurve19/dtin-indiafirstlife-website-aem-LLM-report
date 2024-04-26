import { pageintialization } from '../../../analytics/js/data-layer';
//document.addEventListener("DOMContentLoaded", function () {
    try {
        // pass only these parameters pageName, pageType, siteSection, and siteSubSection
        window.addEventListener('load', function () {
        const pageName = document.getElementById('name').value;
        const pageType = document.getElementById('pageType').value;
        const siteSection = document.getElementById('siteSection').value;
        const siteSubSection = document.getElementById('siteSubSection').value;
        var productId = productId ? productId : '';
        var loginStatus = '';
        var userId = '';
            pageintialization(pageName, pageType, siteSection, siteSubSection,productId,loginStatus,userId);
        });
    } catch (err) {
        console.log(err)
    }
//});