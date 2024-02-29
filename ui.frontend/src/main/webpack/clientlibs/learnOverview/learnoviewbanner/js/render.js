export function renderBlogsData(cardObj, searchInputVal) {
    // console.log(cardObj);

    $('.cards_wrapper').addClass('modelData');
    $('.modelData').addClass('dsp-none');
    if ($('.cards_wrapper').length == 1) {
        $('.modelData').after($('.cards_wrapper').clone());
        $('.modelData').eq(1).addClass('apiData');
        $('.apiData').html('');
        $('.apiData').removeClass('dsp-none');
    }

    let hasResults = false; // Flag to track if any results are found

    cardObj.forEach(function (cardEle) {
        const html = renderingHTML(cardEle, searchInputVal);
        if (html !== "") {
            $('.apiData').append(html); // Append HTML only if it's not empty
            hasResults = true; // Set flag to true if results are found
        }
    });

    if (!hasResults) {
        $('.apiData').append('<div id="noResultsMessage">No Result Found</div>');
    }
}

function renderingHTML(data, searchInputVal) {
    // console.log(data);

    const isSearchValueIncluded = Object.values(data).some(value => {
        if (typeof value === "string" && value.toLowerCase().includes(searchInputVal.toLowerCase())) {
            return true;
        }
        if (Array.isArray(value) && value.some(item => typeof item === "string" && item.toLowerCase().includes(searchInputVal.toLowerCase()))) {
            return true;
        }
        return false;
    });


    if (isSearchValueIncluded) {
        var stringHTML = '<a class="card" href="' + data.pageurl + '.html">' +
            '                                <div class="card_img-section card_video-section">' +
            '                                    <img src="' + data.featuredImage + '" alt="card-image" class="card-img">' +
            '                                </div>' +
            '                                <div class="card_content-section">' +
            '                                    ' +
            '                                    <span class="card_title">' + data.blogtitle + '</span>' +
            '                                    <div class="card-details">' +
            '                                        <span>By ' + data.authorName + ' </span>' +
            '                                        <span>' + data.blog_date + '</span>' +
            '                                        <span>' + data.viewcount + ' Views</span>' +
            '                                    </div>' +
            '                                    <div class="card-description">' +
            '                                        <p>' + data.blog_desc + '</p>' +
            '                                    </div>' +
            '                                </div>' +
            '                            </a>';
        return stringHTML;
    } else {
        return "";
    }
}
