export function renderSearchPageFn(resultData, assetData, cfData) {
    const $blogSearches = $('.blogs_section-blogs_wrapper');
    const $podcastSearches = $('.podcasts_section-podcasts_wrapper');
    const $productSearches = $('.products_section-product_wrapper');
    const $documentSearches = $('.others_section-result_div_wrapper.documents');
    const $othersSearches = $('.others_section-result_div_wrapper.others');


    // Define arrays to store different types of data
    let blogs = [];
    let podcasts = [];
    let others = [];

    // Iterate through the resultData array
    resultData.forEach(function (item) {
        // Check if the searchtags value is not empty
        if (item.searchtags !== "") {
            // Check the searchtags value to determine where to push the item
            if (item.searchtags.includes('blog')) {
                blogs.push(item);
            } else if (item.searchtags.includes('podcast')) {
                podcasts.push(item);
            } else {
                // If searchtags is neither "blogs" nor "podcasts", push it to others
                others.push(item);
            }
        } else {
            // If searchtags is empty, push the item to others
            others.push(item);
        }
    });
    console.log(blogs);
    console.log(podcasts);
    console.log(others);


    // Now you have separate arrays for blogs, podcasts, and others
    // You can perform further operations with these arrays as needed



    $blogSearches.empty(); // Clear existing content
    $podcastSearches.empty(); // Clear existing content
    $productSearches.empty(); // Clear existing content
    $documentSearches.empty(); // Clear existing content


    if (blogs.length === 0) {
        $blogSearches.append('<span>No results found</span>');
    }
    if (podcasts.length === 0) {
        $podcastSearches.append('<span>No results found</span>');
    }
    if (others.length === 0) {
        $othersSearches.append('<span>No results found</span>');
    }
    if (assetData.length === 0) {
        $documentSearches.append('<span>No results found</span>');
    }

    $('.result_page-heading_div-subheading .result-number').text(resultData.length + assetData.length + cfData.length);
    $('[data-result-tab=blogs] sup').text(blogs.length);
    $('[data-result-tab=products] sup').text(cfData.length);
    $('[data-result-tab=podcasts] sup').text(podcasts.length);
    $('[data-result-tab=documents] sup').text(assetData.length);
    $('[data-result-tab=others] sup').text(others.length);

    blogs.forEach(function (blog) {
        $blogSearches.append(generateResultHTML(blog));
    })
    cfData.forEach(function (product) {
        $productSearches.append(generateProductsHTML(product));
    })
    podcasts.forEach(function (podcast) {
        $podcastSearches.append(generatePodcastHTML(podcast));
    })
    assetData.forEach(function (asset) {
        $documentSearches.append(generateDocumentHTML(asset));
    })
    others.forEach(function (other) {
        $othersSearches.append(generateOthersHTML(other));
    })

    // for (let i = 0; i < resultData.length; i++) {

    //     if (blogs.length > 0) {
    //         $blogSearches.append(generateResultHTML(blogs[i]));
    //     }
    //     if (cfData.length > 0) {
    //         $productSearches.append(generateProductsHTML(cfData[i]));
    //     }
    //     if (podcasts.length > 0) {
    //         $podcastSearches.append(generatePodcastHTML(podcasts[i]));
    //     }
    //     if (assetData.length > 0) {
    //         $documentSearches.append(generateDocumentHTML(assetData[i]));
    //     }
    //     if (others.length > 0) {
    //         $othersSearches.append(generateOthersHTML(others[i]));
    //     }
    // }
}


function generateResultHTML(data) {
    // Generate HTML for each data item

    let blogTitle = data.blogtitle != '' ? data.blogtitle : data.title;
    let featureImage = data.featuredImage;
    let redirection = data.url;

    var blogHTML = '<div class="blogs_section-blog_wrapper">' +
        '            <img src="' + featureImage + '" alt="banner">' +
        '            <div class="blog_wrapper-blog_details">' +
        '                <div class="blog_details-blog_detail_tab"><span>Investment</span></div>' +
        '                <h3>' + blogTitle + '</h3>' +
        '                <div class="blog_details-blog_date_div">' +
        '                    <span>IndiaFirst Life</span>' +
        '                    <span> â€¢ 22 Aug 2023 </span>' +
        '                    <span> â€¢ 397 Views</span>' +
        '                </div>' +
        '                <a href="' + redirection + '" class="blog_details-read_more">' +
        '                    <span>Read more</span>' +
        '                </a>' +
        '            </div>' +
        '        </div>';

    return blogHTML;

}

function generatePodcastHTML(data) {
    // Generate HTML for each data item

    let podcastTitle = data.podcasttitle != '' ? data.podcasttitle : data.title;
    let featureImage = data.featuredImage;
    let redirection = data.url;
    let blogDate = data.blog_date;
    let podcastdate = data.podcastdate;

    var blogHTML = '<div class="podcasts_section-podcast_wrapper">' +
        '            <img src="' + featureImage + '" alt="banner">' +
        '            <div class="podcast_wrapper-podcast_details">' +
        '                <div class="podcast_details-podcast_detail_tab"><span></span></div>' +
        '                <h3>' + podcastTitle + '</h3>' +
        '                <div class="podcast_details-podcast_date_div">' +
        '                    <span>Munish Bhardwaj</span>' +
        '                    <span> â€¢ 22 Aug 2023 </span>' +
        '                    <span> â€¢ 397 Views</span>' +
        '                </div>' +
        '            </div>' +
        '        </div>';

    return blogHTML;

}

function generateProductsHTML(data) {


    let productName = data.productName;
    let productImage = data.productImage;
    let productBenefits = data.productBenefits;

    // Parse the HTML string
    const parser = new DOMParser();
    const doc = parser.parseFromString(productBenefits, 'text/html');

    // Select all <p> elements and extract their text content
    const paragraphs = Array.from(doc.querySelectorAll('p')).map(p => p.textContent.trim());

    let productBuyNowUrlAndCtaText = data.productBuyNowUrlAndCtaText;
    let porductDetailPageUrl = data.porductDetailPageUrl;

    var productsHTML = '<div class="products_section-product_card">' +
        '            <div class="product_wrapper-img_div">' +
        productImage
    '            </div>' +
        '            <div class="product_wrapper-plan_div">' +
        '                <div class="plan_div-plan_tab dsp-none">' +
        '                    <span>Term Insurance</span>' +
        '                </div>' +
        '                <h3>' + productName + '</h3>' +
        '                <p class="plan_div-plan_description dsp-none"></p>' +
        '            </div>' +
        '            <div class="product_wrapper-plan_features">' +
        '            </div>' +
        '            <div class="product_wrapper-plan_buttons">' +
        '                <div class="plan_buttons-calculate">' +
        '                    <span>Calculate Premium</span>' +
        '                </div>' +
        '                <div class="plan_buttons-learn">' +
        '                    <span>Learn more</span>' +
        '                </div>' +
        '            </div>' +
        porductDetailPageUrl
    productBuyNowUrlAndCtaText
    '        </div>';

    paragraphs.forEach(function (paraEle) {
        let html = `<p><img src="/content/dam/ifliwebsite/search-result/plan-checklist.svg" alt="check"><span>${paraEle}</span></p>`;
        $('.product_wrapper-plan_features').append(html);
    });

    return productsHTML;

}

function generateDocumentHTML(data) {


    let documentTitle = data.heading;
    let documentURL = data.url + '.coredownload.inline.pdf';

    var documentHTML = '<div class="others_section-result_div">' +
        '        <h3>' + documentTitle + '</h3>' +
        '        <p class="dsp-none">Get Term Life Insurance Plan from IndiaFirst at affordable premiums with 40 years coverage to secure family\'s' +
        '            financial needs. Know more about IndiaFirst Life Plan now!</p>' +
        '        <a href="' + documentURL + '" class="result_div-know_more" target="_blank">Know More</a>' +
        '    </div>';
    return documentHTML;

}

function generateOthersHTML(data) {

    let documentTitle;

    switch (true) {
        case data.blogtitle !== '':
            documentTitle = data.blogtitle;
            break;
        case data.podcasttitle !== '':
            documentTitle = data.podcasttitle;
            break;
        case data.heading !== '':
            documentTitle = data.heading;
            break;
        case data.title !== '':
            documentTitle = data.title;
            break;
        default:
            documentTitle = ''; // Provide a default title if none of the conditions are met
            break;
    }

    let documentURL;

    if (data.url.includes('.pdf')) {
        documentURL = data.url + '.coredownload.inline.pdf';
    } else {
        documentURL = data.url;
    }

    var documentHTML = '<div class="others_section-result_div">' +
        '        <h3>' + documentTitle + '</h3>' +
        '        <p class="dsp-none">Get Term Life Insurance Plan from IndiaFirst at affordable premiums with 40 years coverage to secure family\'s' +
        '            financial needs. Know more about IndiaFirst Life Plan now!</p>' +
        '        <a href="' + documentURL + '" class="result_div-know_more" target="_blank">Know More</a>' +
        '    </div>';
    return documentHTML;

}