export function renderSearchPageFn(resultData, assetData, cfData, count) {
    const $blogSearches = $('.blogs_section-blogs_wrapper');
    const $podcastSearches = $('.podcasts_section-podcasts_wrapper');
    const $productSearches = $('.products_section-product_wrapper');
    const $documentSearches = $('.others_section-result_div_wrapper.documents');
    const $othersSearches = $('.others_section-result_div_wrapper.others');


    // Define arrays to store different types of data
    let blogs = [];
    let podcasts = [];
    let others = [];

    var count =parseInt(document.getElementById("searchpagecount").value);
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

    // Render blogs
    renderContent(blogs, $blogSearches, generateResultHTML, count);

    // Render podcasts
    renderContent(podcasts, $podcastSearches, generatePodcastHTML, count);

    // Render products
    renderContent(cfData, $productSearches, generateProductsHTML, count);

    // Render documents
    renderContent(assetData, $documentSearches, generateDocumentHTML, count);

    // Render others
    renderContent(others, $othersSearches, generateOthersHTML, count);

    // Update result numbers
    updateResultNumbers(resultData, assetData, cfData, blogs, podcasts, others);


    if (blogs.length === 0) {
        $blogSearches.append('<span>No results found</span>');
    }else if(blogs.length > count){ 
        $blogSearches[0].parentElement.querySelector(".viewMore").classList.remove('dsp-none');
        $blogSearches[0].parentElement.querySelector(".viewMore").classList.add('dsp-block');
    }
    if (podcasts.length === 0) {
        $podcastSearches.append('<span>No results found</span>');
    } else if(podcasts.length > count){ 
        $podcastSearches[0].parentElement.querySelector(".viewMore").classList.remove('dsp-none');
        $podcastSearches[0].parentElement.querySelector(".viewMore").classList.add('dsp-block');
    }
    if (others.length === 0) {
        $othersSearches.append('<span>No results found</span>');
    } else if(others.length > count) { 
        $othersSearches[0].parentElement.querySelector(".viewMore").classList.remove('dsp-none');
        $othersSearches[0].parentElement.querySelector(".viewMore").classList.add('dsp-block');
    }
    if (assetData.length === 0) {
        $documentSearches.append('<span>No results found</span>');
    } else if(assetData.length > count){ 
        $documentSearches[0].parentElement.querySelector(".viewMore").classList.remove('dsp-none');
        $documentSearches[0].parentElement.querySelector(".viewMore").classList.add('dsp-block');
    }

    // $('.result_page-heading_div-subheading .result-number').text(resultData.length + assetData.length + cfData.length);
    // $('[data-result-tab=blogs] sup').text(blogs.length);
    // $('[data-result-tab=products] sup').text(cfData.length);
    // $('[data-result-tab=podcasts] sup').text(podcasts.length);
    // $('[data-result-tab=documents] sup').text(assetData.length);
    // $('[data-result-tab=others] sup').text(others.length);

    // blogs.forEach(function (blog) {
    //     $blogSearches.append(generateResultHTML(blog));
    // })
    // cfData.forEach(function (product) {
    //     $productSearches.append(generateProductsHTML(product));
    // })
    // podcasts.forEach(function (podcast) {
    //     $podcastSearches.append(generatePodcastHTML(podcast));
    // })
    // assetData.forEach(function (asset) {
    //     $documentSearches.append(generateDocumentHTML(asset));
    // })
    // others.forEach(function (other) {
    //     $othersSearches.append(generateOthersHTML(other));
    // })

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

function renderContent(data, $container, generateHTMLFunction, visibleItemCount) {
    $container.empty(); // Clear existing content

    let counterflag = true;
    // Loop through the data array
    for (let i = 0; i < data.length; i++) {
        // Generate HTML markup for each data item
        const html = generateHTMLFunction(data[i]);
        
        // Append the HTML to the container
        if (i < visibleItemCount) {
            // If the index is less than the visible item count, remove 'dsp-none' class
            $container.append(html);
            
        } else {
            // If the index is equal to or greater than the visible item count, add 'dsp-none' class
            $container.append($(html).addClass('dsp-none'));
        }
    }
    
    
}

// Function to update result numbers
function updateResultNumbers(resultData, assetData, cfData, blogs, podcasts, others) {
    $('.result_page-heading_div-subheading .result-number').text(resultData.length + assetData.length + cfData.length);
    $('[data-result-tab=blogs] sup').text(blogs.length);
    $('[data-result-tab=products] sup').text(cfData.length);
    $('[data-result-tab=podcasts] sup').text(podcasts.length);
    $('[data-result-tab=documents] sup').text(assetData.length);
    $('[data-result-tab=others] sup').text(others.length);
}


function generateResultHTML(data) {
    // Generate HTML for each data item

    let blogTitle = data.blogtitle != '' ? data.blogtitle : data.title;
    let featureImage = data.featuredImage;
    let redirection = data.url;
    let blogDate = data.blog_date != '' ? formatDate(data.blog_date) : '';
    let authorName = data.authorName;

    var blogHTML = '<div class="blogs_section-blog_wrapper">' +
        '            <img src="' + featureImage + '" alt="banner">' +
        '            <div class="blog_wrapper-blog_details">' +
        '                <div class="blog_details-blog_detail_tab dsp-none"><span>Investment</span></div>' +
        '                <h3>' + blogTitle + '</h3>' +
        '                <div class="blog_details-blog_date_div">' +
        '                    <span>' + authorName + '</span>' +
        '                    <span>' + blogDate + '</span>' +
        '                    <span class="dsp-none"></span>' +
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
    let podcastdate = data.podcastdate != '' ? formatDate(data.podcastdate) : '';
    let authorName = data.authorName;

    var blogHTML = '<a href="' + redirection + '"><div class="podcasts_section-podcast_wrapper">' +
        '            <img src="' + featureImage + '" alt="banner">' +
        '            <div class="podcast_wrapper-podcast_details">' +
        '                <div class="podcast_details-podcast_detail_tab"><span></span></div>' +
        '                <h3>' + podcastTitle + '</h3>' +
        '                <div class="podcast_details-podcast_date_div">' +
        '                    <span>' + authorName + '</span>' +
        '                    <span>' + podcastdate + ' </span>' +
        '                    <span class="dsp-none"></span>' +
        '                </div>' +
        '            </div>' +
        '        </div></a>';

    return blogHTML;

}

function generateProductsHTML(data) {
    let productName = data.productName;
    let productImage = data.productImage;
    let productBenefits = data.productBenefits;
    // Regular expression to match content inside <li> tags
    const regex = /<li>(.*?)<\/li>/g;

    // Array to store extracted content
    var paragraphs = [];
    let match;

    // Extract content inside <li> tags and store in array
    while ((match = regex.exec(productBenefits)) !== null) {
        paragraphs.push(match[1]);
    }

    // console.log("List Items:", paragraphs);


    let productBuyNowUrlAndCtaText = data.productBuyNowUrlAndCtaText;
    let productDetailPageUrl = data.porductDetailPageUrl;

    let productsHTML = '<div class="products_section-product_card">' +
        '<div class="product_wrapper-img_div">' +
        productImage +
        '</div>' +
        '<div class="product_wrapper-plan_div">' +
        '<div class="plan_div-plan_tab dsp-none">' +
        '<span>Term Insurance</span>' +
        '</div>' +
        '<h3>' + productName + '</h3>' +
        '<p class="plan_div-plan_description dsp-none"></p>' +
        '</div>' +
        '<div class="product_wrapper-plan_features">' +
        '</div>' +
        '<div class="product_wrapper-plan_buttons">' +
        '<div class="plan_buttons-calculate">' +
        '</div>' +
        '<div class="plan_buttons-learn">' +
        '</div>' +
        '</div>' +
        '</div>';

    // Create a jQuery object from the productsHTML string
    let $productsHTML = $(productsHTML);

    // Select the features container within the product card
    let $featuresContainer = $productsHTML.find('.product_wrapper-plan_features');

    // Append each paragraph as a list item to the features container
    paragraphs.forEach(function (paraEle) {
        let html = `<p><img src="/content/dam/ifliwebsite/search-result/plan-checklist.svg" alt="check"><span>${paraEle}</span></p>`;
        $featuresContainer.append(html);
    });

    // Set the product detail page URL as the href of the "Learn more" button
    $productsHTML.find('.plan_buttons-calculate').append(productDetailPageUrl);
    $productsHTML.find('.plan_buttons-learn').append(productBuyNowUrlAndCtaText);

    // Return the outer HTML of the modified jQuery object
    return $productsHTML.prop('outerHTML');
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

    let desc = data.blog_desc != '' ? data.blog_desc : data.poddesc;

    var documentHTML = '<div class="others_section-result_div">' +
        '        <h3>' + documentTitle + '</h3>' +
        '        <p>' + desc + '</p>' +
        '        <a href="' + documentURL + '" class="result_div-know_more" target="_blank">Know More</a>' +
        '    </div>';
    return documentHTML;

}

function formatDate(inputDate) {
    // Parse inputDate string into a Date object
    const date = new Date(inputDate);

    // Array of month names
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Extract day, month, and year from the date object
    const day = date.getDate();
    const monthIndex = date.getMonth();
    const year = date.getFullYear();

    // Format the date in "dd MMM yyyy" format
    const formattedDate = day + ' ' + monthNames[monthIndex] + ' ' + year;

    return formattedDate;
}

$(document).ready(function () {

    let visibleCount = parseInt(document.querySelector("#searchpagecount").value);
    $('.viewMore').on('click', function (e) {
        let ele = $(this).prev().children('.dsp-none'); // Select only hidden elements
        let batchSize = 6; // Number of elements to show per click

        // Loop through the elements to show
        for (let i = 0; i < batchSize && ele.length > 0; i++) {
            $(ele[i]).removeClass('dsp-none'); // Remove dsp-none class from hidden element
        }

        // Update the result count
        let count = visibleCount;
        visibleCount = parseInt(count) + batchSize;

        // Hide the viewMore button if no hidden elements left
        if ($(this).prev().children('.dsp-none').length === 0) {
            $(this).hide();
        }
    });


});

function segeratteobj(data) { 
    const groupedData = data.reduce((acc, obj) => {
        let searchtags = obj.searchtags
          .replace('[', '')  // Remove '['
          .replace(']', '')  // Remove ']'
          .split(',')
          .map(tag => tag.trim().replace('ifliwebsite:search-tags/', '')); // Remove prefix
        
        // Handle empty searchtags
        if (searchtags.length === 0 || searchtags[0] === "") {
          searchtags = ['others'];
        }
        
        searchtags.forEach(tag => {
          if (!acc[tag]) {
            acc[tag] = [];
          }
          acc[tag].push(obj);
        });
        return acc;
    }, {});
    
    return groupedData;
}