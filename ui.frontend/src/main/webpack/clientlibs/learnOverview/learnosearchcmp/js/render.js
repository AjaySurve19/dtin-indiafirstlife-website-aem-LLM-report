export function renderBlogsData(cardObj, searchInputVal) {
    // Remove existing .apiData elements
    $('.apiData').remove();

    const isSearchValueIncluded = includesSearchValue(cardObj, searchInputVal);

    if (isSearchValueIncluded) {
        $('.learnOverview__cards_section').each(function () {
            const sectionId = $(this).attr('id');
            const sectionWrapper = $(`#${sectionId} .cards_wrapper`);
            sectionWrapper.removeClass('cloned');

            // Check if the .cards_wrapper with data-id exists before proceeding
            if (sectionWrapper.length > 0) {
                // Check if the cloning has already been performed for this section
                if (!sectionWrapper.hasClass('cloned')) {
                    // Process card objects and determine if there are any results
                    const hasResults = processCardObjects(cardObj);

                    // If there are results, clone the wrapper and proceed
                    if (hasResults) {
                        const clonedWrapper = createClonedWrapper(sectionId).addClass('apiData');
                        sectionWrapper.addClass('modelData').addClass('dsp-none').after(clonedWrapper);
                        $('.apiData').html('').removeClass('dsp-none');

                        // Add a class to indicate that cloning has been performed for this section
                        sectionWrapper.addClass('cloned');
                    } else {
                        console.log(`No results found for section ${sectionId}`);
                    }
                }
            } else {
                console.log(`No .cards_wrapper element with data-id found in section ${sectionId}`);
            }
        });
    } else {
        $('.learnOverview__cards_section').each(function () {
            const sectionId = $(this).attr('id');
            const sectionWrapper = $(`#${sectionId} .cards_wrapper`);

            // Check if the .cards_wrapper with data-id exists before proceeding
            if (sectionWrapper.length > 0 && !sectionWrapper.hasClass('apiData')) {
                sectionWrapper.removeClass('cloned');

                const clonedWrapper = createClonedWrapper(sectionId).addClass('apiData');
                sectionWrapper.addClass('modelData').addClass('dsp-none').after(clonedWrapper);
                $('.apiData').html('').removeClass('dsp-none');

                $('.apiData').append('<div id="noResultsMessage">No Result Found</div>');
            } else {
                console.log(`No or duplicate .cards_wrapper element with data-id found in section ${sectionId}`);
            }
        });
    }


    // if (!hasResults) {
    //     $('.apiData').append('<div id="noResultsMessage">No Result Found</div>');
    // }
}

function createClonedWrapper(sectionId) {
    const clonedWrapper = $(`#${sectionId} .cards_wrapper`).clone();
    return clonedWrapper;
}


function processCardObjects(cardObj, searchInputVal) {
    let hasResults = false;
    cardObj.forEach(function (cardEle) {
        const html = generateCardHTML(cardEle, searchInputVal);
        if (html !== "") {
            $('.apiData').append(html);
            hasResults = true;
        }
    });

    // if (!hasResults) {
    //     $('.apiData').append('<div id="noResultsMessage">No Result Found</div>');
    // }

    return hasResults;
}

function generateCardHTML(data) {

    return `
        <a class="card" href="${data.pageurl}.html">
            <div class="card_img-section card_video-section">
                <img src="${data.featuredImage}" alt="card-image" class="card-img">
            </div>
            <div class="card_content-section">
                <span class="card_title">${data.blogtitle}</span>
                <div class="card-details">
                    <span>By ${data.authorName}</span>
                    <span>• ${data.blog_date}</span>
                    <span>• ${data.viewcount} Views</span>
                </div>
                <div class="card-description">
                    <p>${data.blog_desc}</p>
                </div>
            </div>
        </a>`;
}

function includesSearchValue(data, searchInputVal) {
    data.forEach(function(dataEle) {
        return Object.values(dataEle).some(value => {
            if (typeof value === "string" && value.toLowerCase().includes(searchInputVal.toLowerCase())) {
                return true;
            }
            if (Array.isArray(value) && value.some(item => typeof item === "string" && item.toLowerCase().includes(searchInputVal.toLowerCase()))) {
                return true;
            }
            return false;
        });
    })
}
