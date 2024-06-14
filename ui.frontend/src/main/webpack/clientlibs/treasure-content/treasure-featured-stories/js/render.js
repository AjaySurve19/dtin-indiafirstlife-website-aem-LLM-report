import { treasureapi } from "./api"
import { toggleParagraphs, featuredreadpara } from "./treasure-featured-stories";
import { replaceDomain } from '../../../common/common-style/js/replace-domain.js';

$('.treasure-featured-card .dropdown_section .dropdown-content li').click(function (element) { 

    treasureapi(element.currentTarget.getAttribute("data-value"));
})
export function rendertreasurecards(response,identifier) { 

    if (identifier == "recent") {
        response.sort((a, b) => {
            // Convert date strings to Date objects for comparison
            const dateA = new Date(a.treasuredate);
            const dateB = new Date(b.treasuredate);
            return dateB - dateA; // Compare dates
        });
        
        rendertreasurehtml(response);

    } else if (identifier == "popular") { 
        response.sort((a, b) => {
            // First, compare viewcount if both items have it
            if (a.viewcount && b.viewcount) {
                return parseInt(b.viewcount) - parseInt(a.viewcount);
            }
            // If only one item has viewcount, place it before
            else if (a.viewcount) {
                return -1;
            } else if (b.viewcount) {
                return 1;
            }})
        rendertreasurehtml(response)
    }

}

function rendertreasurehtml(resp) { 

    var innerHTMLdiv = '';
    for (var i = 0; i < resp.length; i++) { 
        innerHTMLdiv += ' <div class="featured-stories-card-show">';
        innerHTMLdiv += ' <a href="'+replaceDomain(resp[i].pagepath)+'" class="featured-stories-card">';
        innerHTMLdiv += '  <img src="'+resp[i].treasureimage+'" alt="card-image">';
        innerHTMLdiv += '<div class="feature-description">';
        innerHTMLdiv += ' <h3  class="heading-featured-story">'+resp[i].treasuretitle+'</h3>';
        // innerHTMLdiv += '<div class="featured-para" data-fullText="' + resp[i].treasuredescription + '">' + resp[i].treasuredescription + '<div class="featured-stories-readmore">Read More</div></div>';
        innerHTMLdiv += '</div>';
        innerHTMLdiv += '</a>';
        innerHTMLdiv += '</div>';
    }
    document.querySelector(".treasure-featured-card .featured-stories-cards").innerHTML = innerHTMLdiv;
    toggleParagraphs();
    featuredreadpara();
}