import { replaceDomain } from "../../../common/common-style/js/replace-domain";
import { tabclicks } from "./search-result";
var cardscount = parseInt(document.getElementById("searchpagecount").value);
function renderContent(data, $container, generateHTMLFunction, visibleItemCount) {
    $container.innerHTML = "";
    // Loop through the data array
    for (let i = 0; i < data.length; i++) {
        // Generate HTML markup for each data item
        let html = generateHTMLFunction(data[i]);
        // Create a new DOMParser instance
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        let divElement;
        if ($container.classList.contains("blogs_section-blogs_wrapper")) {
            divElement = doc.querySelector('a');
            // Add class to the <div> element based on the index
            if (doc && i >= visibleItemCount) {
                divElement.classList.add('dsp-none');
            }
            // Append the modified HTML to the container
            $container.appendChild(divElement);
        } else {
            divElement = doc.querySelector('div');
            // Add class to the <div> element based on the index
            if (doc && i >= visibleItemCount) {
                divElement.classList.add('dsp-none');
                 // Append the modified HTML to the container
                $container.appendChild(divElement);
            } else { 
                $container.appendChild(divElement);
            }
           
        }
    }
}

function generateResultHTML(data) {
    // Generate HTML for each data item

    let blogTitle = data.blogtitle != '' ? data.blogtitle : data.podcasttitle;
    if (blogTitle == "") {
        blogTitle = data.title
    }
    let featureImage = data.hasOwnProperty("featuredImage") && data.featuredImage != '' ? data.featuredImage : '';
    if (featureImage == '' || featureImage == undefined) {
        featureImage = data.hasOwnProperty("podcastimage") && data.podcastimage != '' ? data.podcastimage : '';
    }
    let redirection = data.url;
    let blogDate = data.hasOwnProperty("blog_date") && data.blog_date != '' ? '• ' + formatDate(data.blog_date) : '';
    if (blogDate == '' || blogDate == undefined) {
        blogDate = data.hasOwnProperty("podcastdate") && data.podcastdate != '' ? '• ' + formatDate(data.podcastdate) : '';
    }
    if (blogDate == undefined) {
        blogDate = "";
    }
    let authorName = data.hasOwnProperty("authorName") && data.authorName != '' ? data.authorName : '';
    if (authorName == '' || authorName == undefined) {
        authorName = data.hasOwnProperty("poddesc") && data.poddesc != '' ?  data.poddesc : '';
    }
    if (authorName == undefined) {
        authorName = '';
    }
    let viewcount = data.hasOwnProperty("viewcount") && data.viewcount != '' ?  '• '+data.viewcount+' Views' : '';


    var blogHTML = '<a href="' +replaceDomain(redirection) + '" class="blogs_section-blog_wrapper">'
    if (featureImage != '') {
        blogHTML += '            <img src="' + featureImage + '" alt="banner">'
    }
    let tagshtml='';
    if (data.hasOwnProperty("cat_type") && data.cat_type != '') {
        let tags = data.cat_type.replace("[", "").replace("]", "").split(",");
      
        for (var i = 0; i < tags.length; i++) {
            tagshtml = '<div class="blog_details-blog_detail_tab">';
            tagshtml += ' <span>' + tags[i].replace("ifliwebsite:blog-type/", "").replaceAll("-", "") + '</span>';
            tagshtml += '</div>';
        }
       
    } else if (data.hasOwnProperty("podcastepisode") && data.podcastepisode != '') { 
        tagshtml = '<div class="blog_details-blog_detail_tab">'+
            '<span>' + data.podcastepisode + '</span>'+
             '</div>';
    }
    
    blogHTML += '<div class="blog_wrapper-blog_details">'
    if (tagshtml != '') {
        blogHTML +='' + tagshtml + ''
    }
    blogHTML += '<h3>' + blogTitle + '</h3>' +
        '                <div class="blog_details-blog_date_div">' +
        '                    <span> ' + authorName + '</span>' +
        '                    <span>' + blogDate + '</span>' +
        '                    <span>' + viewcount + '</span>' +
        '                    <span class="dsp-none"></span>' +
        '                </div>' +
        '            </div>' +
        '        </a>';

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
        '<p class="plan_div-plan_description">'+data.productDescription.replaceAll("<p>","").replaceAll("</p>","")+'</p>' +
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
    var htmlString = productBuyNowUrlAndCtaText;
    var pattern = /href="([^"]*)"/;
    var matchhref = htmlString.match(pattern);
    if (matchhref) {
        var currentHref = matchhref[1];
        
        // Define the new href value
        var newHref = replaceDomain(currentHref);
        
        // Replace the old href value with the new one
        var newHtmlString = htmlString.replace(pattern, 'href="' + newHref + '"');
        
        productBuyNowUrlAndCtaText=newHtmlString; 
    }
    $productsHTML.find('.plan_buttons-learn').append(productBuyNowUrlAndCtaText);

    // Return the outer HTML of the modified jQuery object
    return $productsHTML.prop('outerHTML');
}

function generateDocumentHTML(data) {

    let documentTitle = data.heading;
    let documentURL = data.url + '.coredownload.inline.pdf';

    var documentHTML = '<div class="others_section-result_div">' +
        '<a href="' + documentURL + '"  target="_blank"">' +
        '        <h3>' + documentTitle + '</h3>' +
        '        <p class="dsp-none">Get Term Life Insurance Plan from IndiaFirst at affordable premiums with 40 years coverage to secure family\'s' +
        '            financial needs. Know more about IndiaFirst Life Plan now!</p>' +
        '        <div class="result_div-know_more">Know More</div>' +
        '    </a></div>';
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
    if (desc == '' || desc == undefined) {
        desc = '';
    }
    var documentHTML = '<div class="others_section-result_div">' +
        '<a  href="' + replaceDomain(documentURL)+ '" target="_blank">' +
        '        <h3>' + documentTitle + '</h3>' +
        '        <p>' + desc + '</p>' +
        '        <div class="result_div-know_more" >Know More</div>' +
        '    </a></div>';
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

function viewMore() {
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
}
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


export function renderTabsSearch(resultData, assetData, cfResult) {
    $('.result_page-heading_div-subheading .result-number').text(resultData.length + assetData.length + cfResult.length);
    if (cfResult.length > 0) {
        rendertabHtml("products", cfResult.length, cfResult);
    }
    if (assetData.length > 0) {
        rendertabHtml("documents", assetData.length, assetData);
    }
    let resultDataseg = segeratteobj(resultData);
    let tabname = Object.keys(resultDataseg);
    for (let i = 0; i < tabname.length; i++) {
        rendertabHtml(tabname[i], resultDataseg[tabname[i]].length, resultDataseg[tabname[i]]);
    }

    document.querySelectorAll(".tabs_div-tab")[0].classList.add("active");
    document.querySelector("#result_page-searchresults-wrapper").firstElementChild.classList.remove("dsp-none");
    tabclicks();
    viewMore();
}

function rendertabHtml(tabname, count, data) {
    let documentHTML = "";
    documentHTML = ' <div class="tabs_div-tab tabs_div-tab_evt" data-result-tab="' + tabname + '">'
    documentHTML += '<img class="tab-arrow_icon" src="/content/dam/ifliwebsite/search-result/arrow.svg" alt="arr">'
    documentHTML += '<span>' + capitalizeWords(tabname) + ' </span><sup>' + count + '</sup>'
    documentHTML += '</div>'
    document.querySelector("#searchtabs").innerHTML += documentHTML;

    let sectiongeneration = '';

    if (tabname == "products") {
        sectiongeneration += '<div class="result_page-products_section box-container result_page-tab_content dsp-none" data-result_tab-content="' + tabname + '">'
        sectiongeneration += '<h2 class="products_section-heading">' + capitalizeWords(tabname) + '</h2>'
        sectiongeneration += '<div class="products_section-product_wrapper"></div>';
        sectiongeneration += '<div class="others_section-load_more viewMore  dsp-none"><span>Load More</span></div>';
        sectiongeneration += '<div>';
    } else if (tabname == "learn-insurance") {
        sectiongeneration += '<div class="result_page-blogs_section box-container result_page-tab_content dsp-none" data-result_tab-content="' + tabname + '">';
        sectiongeneration += '<h2 class="blogs_section-heading">' + capitalizeWords(tabname) + '</h2>';
        sectiongeneration += '<div class="blogs_section-blogs_wrapper"></div>';
        sectiongeneration += '<div class="others_section-load_more viewMore  dsp-none"><span>Load More</span></div>';
        sectiongeneration += '<div>';
    } else {
        sectiongeneration += '<div class="result_page-others_section box-container result_page-tab_content dsp-none" data-result_tab-content="' + tabname + '">';
        sectiongeneration += '<h2 class="others_section-heading">' + capitalizeWords(tabname) + '</h2>'
        sectiongeneration += '<div class="others_section-result_div_wrapper others"></div>';
        sectiongeneration += '<div class="others_section-load_more viewMore  dsp-none"><span>Load More</span></div>';
        sectiongeneration += '<div>';

    }

    document.querySelector("#result_page-searchresults-wrapper").innerHTML += sectiongeneration;


    if (tabname == "products") {
        renderContent(data, document.querySelector("#result_page-searchresults-wrapper .products_section-product_wrapper"), generateProductsHTML, cardscount);
        if (data.length > cardscount) {
            document.querySelector("#result_page-searchresults-wrapper .result_page-tab_content[data-result_tab-content=" + tabname + "] .viewMore").classList.remove('dsp-none');
            document.querySelector("#result_page-searchresults-wrapper .result_page-tab_content[data-result_tab-content=" + tabname + "] .viewMore").classList.add('dsp-block');
        }
    } else if (tabname == "learn-insurance") {
        renderContent(data, document.querySelector("#result_page-searchresults-wrapper .blogs_section-blogs_wrapper"), generateResultHTML, cardscount);
        if (data.length > cardscount) {
            document.querySelector("#result_page-searchresults-wrapper .blogs_section-blogs_wrapper").parentElement.querySelector(".viewMore").classList.remove('dsp-none');
            document.querySelector("#result_page-searchresults-wrapper .blogs_section-blogs_wrapper").parentElement.querySelector(".viewMore").classList.add('dsp-block');
        }
    } else if (tabname == "documents") {
        renderContent(data, document.querySelector("#result_page-searchresults-wrapper .result_page-tab_content[data-result_tab-content=" + tabname + "] .others"), generateDocumentHTML, cardscount);
        if (data.length > cardscount) {
            document.querySelector("#result_page-searchresults-wrapper .result_page-tab_content[data-result_tab-content=" + tabname + "] .viewMore").classList.remove('dsp-none');
            document.querySelector("#result_page-searchresults-wrapper .result_page-tab_content[data-result_tab-content=" + tabname + "] .viewMore").classList.add('dsp-block');
        }
    } else {
        renderContent(data, document.querySelector("#result_page-searchresults-wrapper .result_page-tab_content[data-result_tab-content=" + tabname + "] .others"), generateOthersHTML, cardscount);
        if (data.length > cardscount) {
            document.querySelector("#result_page-searchresults-wrapper .result_page-tab_content[data-result_tab-content=" + tabname + "] .viewMore").classList.remove('dsp-none');
            document.querySelector("#result_page-searchresults-wrapper .result_page-tab_content[data-result_tab-content=" + tabname + "] .viewMore").classList.add('dsp-block');
        }
    }


}

function capitalizeWords(str) {
    return str.split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}