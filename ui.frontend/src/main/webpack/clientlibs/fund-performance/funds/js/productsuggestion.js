import { groupBy } from "./render";
import { productslick } from "./fundscript.js"
export function productshtml(response) {
    response.forEach(obj => {
        obj.productName = obj.productName.trim(); // Remove leading and trailing spaces
    });
    var productsdata = groupBy(response, 'productName');
    document.querySelector(".ifl-fund-performance .productsuggestion").innerHTML = "";
   
    for (const productName in productsdata) {

        if (productsdata[productName].length > 0) {
            var producthtml = '';
            var currentProduct = productsdata[productName][0];
            const htmlString = currentProduct.productBuyNowUrlAndCtaText.html;
            var tempElement = document.createElement('div');
            tempElement.innerHTML = htmlString;
            // Extract href value
            var hrefValue = tempElement.querySelector('a').getAttribute('href');
            tempElement.remove();
            producthtml += '<div class="prod-card">'
            producthtml += '<div class="prod-img ">' + (currentProduct.productImage.html).replace("<p>", "").replace("</p>", "");
            producthtml += '</div>'
            producthtml += '<div class="prod-content">'
            producthtml += '<h2 class="prod-title">' + currentProduct.productName + '</h2> '
            producthtml += '<span class="prod-desc">' + currentProduct.productDescription.markdown + '</span>'
            producthtml += '<ul class="prod-points">'
            producthtml += (currentProduct.productBenefits.html).replace("<ul>", "").replace("</ul>", "");
            producthtml += '</ul>'
            producthtml += ' <div class="investbtn-wrap"><a class="invest-btn" href="' + hrefValue + '">Invest Now</a> </div>'
            producthtml += ' </div>'
            producthtml += ' </div>'
            document.querySelector(".ifl-fund-performance .productsuggestion").innerHTML += producthtml;
        }
    }
    if (window.matchMedia("(max-width: 767px)").matches) {
        if ($(".ifl-fund-performance .productsuggestion .prod-card").length > 1) {
            productslick();
        }
    } else {
        if ($(".ifl-fund-performance .productsuggestion .prod-card").length >= 3) {
            productslick();
        }
    }
}