import { replaceDomain } from "../../../common/common-style/js/replace-domain";
import { videopopupreinit } from "./learnosearchcmp"
export function renderBlogsData(cardObj, searchInputVal, identifier, visibleCount) {
    // Remove existing .apiData elements

    const sectionWrapper = $(`[data-identifier=${identifier}] .cards_wrapper`);

    // Check if the .cards_wrapper with data-id exists before proceeding
    if (sectionWrapper.length > 0) {
        if (!sectionWrapper.hasClass('cloned')) {
            const clonedWrapper = createClonedWrapper(sectionWrapper).addClass('apiData');
            if (!sectionWrapper.hasClass('apiData')) {
                sectionWrapper.addClass('dsp-none').after(clonedWrapper);
                $(clonedWrapper).html('').removeClass('dsp-none');

                // Add a class to indicate that cloning has been performed for this section
                sectionWrapper.addClass('cloned');
            }
            $(`[data-identifier=${identifier}] .cards_wrapper.apiData`).html('');
        }

        // Get the active tag value
        let tagValue = '';
        $('.tagTag').each(function () {
            if ($(this).prev().hasClass('active')) {
                tagValue = $(this).val();
                return false; // Exit the loop once the active tag is found
            }
        });

        // Process card objects only once per sectionWrapper
        processCardObjects(cardObj, searchInputVal, identifier, $(`[data-identifier=${identifier}] .apiData`), tagValue, visibleCount);
    } else {
        console.log(`No .cards_wrapper element with data-id found in section`);
    }
}

function createClonedWrapper(sectionWrapper) {
    const clonedWrapper = $(sectionWrapper).clone();
    return clonedWrapper;
}

function processCardObjects(cardObj, searchInputVal, identifier, sectionWrapper, tagValue, visibleCount) {
    let hasResults = false;
    // console.log(cardObj);

    // Get the filtered card objects based on the identifier
    const filteredCardObj = (identifier === 'Blogs' && cardObj.hasOwnProperty(tagValue)) ? cardObj[tagValue] : cardObj;

    let searchValueIncludedArray = []; // Array to store whether search value is included for each card
    // Iterate through each card element in the filtered cardObj
    filteredCardObj.forEach(function (cardEle, index) {

        const isSearchValueIncluded = includesSearchValue(cardEle, searchInputVal);
        searchValueIncludedArray.push(isSearchValueIncluded);

        let trueCount = searchValueIncludedArray.filter(value => value === true).length;

        var isHidden = "";
        if (visibleCount !== "" && trueCount > visibleCount) {
            isHidden = 'dsp-none ' + index;
        }
        if (searchValueIncludedArray.length > 0) {
            const html = generateCardHTML(cardEle, searchInputVal, isHidden);
            if (html !== "") {
                $(sectionWrapper).append(html); // Append to the section wrapper
                hasResults = true;
            }
        }
    });

    let trueCount = searchValueIncludedArray.filter(value => value === true).length;

    if ((searchValueIncludedArray.length > 0 && trueCount <= visibleCount)) {
        $(sectionWrapper).parent().find('.viewMore').removeClass('dsp-block').addClass('dsp-none');
    } else {
        $(sectionWrapper).parent().find('.viewMore').removeClass('dsp-none').addClass('dsp-block');
    }

    videopopupreinit();
    // If no results found and the message does not already exist, append "No Result Found" message to the correct section wrapper
    if (!hasResults && $(sectionWrapper).find('#noResultsMessage').length === 0) {
        $(sectionWrapper).append('<div id="noResultsMessage">No Result Found</div>');
        $(sectionWrapper).parent().find('.viewMore').removeClass('dsp-block').addClass('dsp-none');
    }

}

function generateCardHTML(data, searchInputVal, isHidden) {
    const isSearchValueIncluded = includesSearchValue(data, searchInputVal);
    let featuredImage = data.featuredImage ? data.featuredImage : data.podcastimage ? data.podcastimage : '';
    let pageUrl = data.hasOwnProperty('pageurl') ? data.pageurl :"";
    let title = data.blogtitle ? data.blogtitle : data.podcasttitle ? data.podcasttitle : '';
    let authorName = data.authorName ? data.authorName : data.poddesc ? data.poddesc : '';
    let blogDate = data.blog_date ? data.blog_date : data.podcastdate ? data.podcastdate : '';
    let viewcount = data.hasOwnProperty("viewcount") && data.viewcount != '' ? '• ' + data.viewcount + ' Views' : '';
    let blogDesc = data.blog_desc ? data.blog_desc : '';
    let podcastaudio = data.podcastaudio ? data.podcastaudio : '';
    let youtubeId = data.hasOwnProperty('youtubeId') ? 'https://www.youtube.com/embed/' + data.youtubeId : '';

    let videostring = '';
    if (youtubeId != null && youtubeId != undefined && youtubeId != '') {
        videostring = '<div class="card_img-section card_video-section" data-video-link="' + youtubeId + '">';
    } else {
        videostring = '<div class="card_img-section card_video-section">';
    }
    videostring += '<img src = "' + featuredImage + '" alt = "card-image" class="card-img">'
    videostring += '</div>'
    let hrefattr = '';
    if (pageUrl != '') {
        hrefattr = 'href=' +replaceDomain (pageUrl);
    }

    if (isSearchValueIncluded && (featuredImage || pageUrl || title || authorName || blogDate || viewcount || blogDesc || podcastaudio)) {
        return `
            <a class="card ${isHidden}" ${hrefattr}>
                ${videostring}
                <div class="card_content-section">
                    <span class="card_title">${title}</span>
                    <div class="card-details">
                        <span>By ${authorName}</span>
                        <span>• ${blogDate}</span>
                        <span> ${viewcount} Views</span>
                    </div>
                    <div class="card-description">
                        <p>${blogDesc}</p>
                    </div>
                </div>
            </a>`;
    } else {
        return "";
    }
}

function includesSearchValue(data, searchInputVal) {
    return Object.values(data).some(value => {
        if (typeof value === "string" && value.toLowerCase().includes(searchInputVal.toLowerCase())) {
            return true;
        }
        if (Array.isArray(value) && value.some(item => typeof item === "string" && item.toLowerCase().includes(searchInputVal.toLowerCase()))) {
            return true;
        }
        return false;
    });
}
