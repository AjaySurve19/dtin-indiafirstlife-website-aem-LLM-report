import { replaceDomain } from "../../../common/common-style/js/replace-domain";
import { tabclicks } from "./search-result";
var cardscount =  21 ;
export function renderContent(data) {
    $('.result-container .result-count .result-number').text(data.length);
    var $container = document.querySelector(".result-container .parent-container .card-container");
    $container.innerHTML = "";
    // Loop through the data array
    for (let i = 0; i < data.length; i++) {
        /* // Generate HTML markup for each data item
        let html = generateResultHTML(data[i]);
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
           
        } */
        if(data[i].blogtitle){
            var cardHtml=`<div class="nominee-card">
                <div class="teaser">
                    <div class="cmp-teaser">
                    <div class="cmp-teaser__content">
                        <h2 class="cmp-teaser__title">
                        ${data[i].blogtitle}
                        </h2>

                        <div class="cmp-teaser__description">
                        <p>
                            ${data[i].blog_desc}
                        </p>
                        </div>

                        <div class="cmp-teaser__action-container">
                        <a class="cmp-teaser__action-link"
                            href="${data[i].url}">Read More</a>
                        </div>
                    </div>

                    <div class="cmp-teaser__image">
                        <div class="cmp-image">
                        <img class="cmp-image__image" src="${data[i].featuredImage}" alt="card-image" />
                        </div>
                    </div>
                    </div>
                </div>
            </div>`;
            $container.innerHTML += cardHtml;
        }
    }
}

/* function generateResultHTML(data) {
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
} */

/* function rendertabHtml(tabname, count, data) {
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


} */
/* 
function capitalizeWords(str) {
    return str.split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
} */