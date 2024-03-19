export function renderSearchResult(resultData, assetData, count) {
    $('.search_result_div-popular_searches_div').removeClass('dsp-none');
    $('.popular_searches_div-popular_searches').empty(); // Clear existing content

    count /= 2;

    for (let i = 0; i < count && i < resultData.length; i++) {
        $('.popular_searches_div-popular_searches').append(generateResultHTML(resultData[i]));
    }
    for (let i = 0; i < count && i < assetData.length; i++) {
        $('.popular_searches_div-popular_searches').append(generateResultPdfHTML(assetData[i]));
    }
}

function generateResultHTML(data) {
    // Generate HTML for each data item
    let resultHTML = `<h3><a href="${data.url}">${data.title}</a></h3>`;
    return resultHTML;
}

function generateResultPdfHTML(data) {
    // Generate HTML for each data item
    let resultHTML = `<h3><a href="${data.url + '.coredownload.inline.pdf'}" target="_blank">${data.heading}</a></h3>`;
    return resultHTML;
}
