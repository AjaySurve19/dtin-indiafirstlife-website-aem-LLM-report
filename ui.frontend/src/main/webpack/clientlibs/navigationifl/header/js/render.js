export function renderSearchResult(resultData, count) {
    $('.search_result_div-popular_searches_div').removeClass('dsp-none');
    $('.popular_searches_div-popular_searches').empty(); // Clear existing content

    for (let i = 0; i < count && i < resultData.length; i++) {
        $('.popular_searches_div-popular_searches').append(generateResultHTML(resultData[i]));
    }
}

function generateResultHTML(data) {
    // Generate HTML for each data item
    let resultHTML = `<h3><a href="${data.url}">${data.title}</a></h3>`;
    return resultHTML;
}
