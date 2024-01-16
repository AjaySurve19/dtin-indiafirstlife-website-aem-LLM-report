import { pageintialization } from '../../../analytics/js/data-layer';
try {
    // pass only these parameters pageName, pageType, siteSection, and siteSubSection
    const pageName = document.getElementById('name').value;
    const pageType = document.getElementById('pageType').value;
    const siteSection = document.getElementById('siteSection').value;
    const siteSubSection = document.getElementById('siteSubSection').value;
    window.addEventListener('load', function () {
        pageintialization(pageName, pageType, siteSection, siteSubSection);
    });
} catch (err) {
    console.log(err)
}