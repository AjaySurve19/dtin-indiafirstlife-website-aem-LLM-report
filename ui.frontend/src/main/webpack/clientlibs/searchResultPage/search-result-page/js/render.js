export function renderSearchPageFn(resultData, assetData) {
    const $blogSearches = $('.blogs_section-blogs_wrapper');
    $blogSearches.empty(); // Clear existing content
    const isAssetDataPresent = Array.isArray(assetData) && assetData.length > 0;
    const isResultDataPresent = Array.isArray(resultData) && resultData.length > 0;

    for (let i = 0; i < resultData.length; i++) {
        $blogSearches.append(generateResultHTML(resultData[i]));
    }
}

function generateResultHTML(data) {
    // Generate HTML for each data item

    var blogHTML = '<div class="blogs_section-blog_wrapper">' +
        '            <img src="/content/dam/ifliwebsite/search-result/blogs-banner.png" alt="banner">' +
        '            <div class="blog_wrapper-blog_details">' +
        '                <div class="blog_details-blog_detail_tab"><span>Investment</span></div>' +
        '                <h3>Life Insurance Guide</h3>' +
        '                <div class="blog_details-blog_date_div">' +
        '                    <span>IndiaFirst Life</span>' +
        '                    <span> â€¢ 22 Aug 2023 </span>' +
        '                    <span> â€¢ 397 Views</span>' +
        '                </div>' +
        '                <a href="#" class="blog_details-read_more">' +
        '                    <span>Read more</span>' +
        '                </a>' +
        '            </div>' +
        '        </div>';

    return blogHTML;
}

