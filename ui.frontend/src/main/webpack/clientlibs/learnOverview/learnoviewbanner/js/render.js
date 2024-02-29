export function renderBlogsData(cardObj, searchInputVal) {
    console.log(cardObj);

    document.querySelector('.cards_wrapper').innerHTML = ""
    cardObj.forEach(function (cardEle) {
        document.querySelector('.cards_wrapper').innerHTML += renderingHTML(cardEle, searchInputVal)
    })

}

function renderingHTML(data, searchInputVal) {
    console.log(data);

    const isSearchValueIncluded = Object.values(data).some(value => {
        if (typeof value === "string" && value.toLowerCase().includes(searchInputVal.toLowerCase())) {
            return true;
        }
        if (Array.isArray(value) && value.some(item => typeof item === "string" && item.toLowerCase().includes(searchInputVal.toLowerCase()))) {
            return true;
        }
        return false;
    });

    console.log(isSearchValueIncluded);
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