export function renderSearchResult(resultData, assetData, count) {
    const $popularSearches = $('.popular_searches_div-popular_searches');
    $popularSearches.empty(); // Clear existing content
    const isAssetDataPresent = Array.isArray(assetData) && assetData.length > 0;
    const isResultDataPresent = Array.isArray(resultData) && resultData.length > 0;

    if (isAssetDataPresent) {
        count /= 2;
    }
    if (isResultDataPresent) {
        count /= 2;
    }

    for (let i = 0; i < count && i < resultData.length; i++) {
        $popularSearches.append(generateResultHTML(resultData[i]));
    }
    for (let i = 0; i < count && i < assetData.length; i++) {
        $popularSearches.append(generateResultPdfHTML(assetData[i]));
    }
}

function generateResultHTML(data) {
    // Generate HTML for each data item
    return `<h3><a href="${data.url}">${data.title}</a></h3>`;
}

function generateResultPdfHTML(data) {
    // Generate HTML for each data item
    return `<h3><a href="${data.url}.coredownload.inline.pdf" target="_blank">${data.heading}</a></h3>`;
}
``