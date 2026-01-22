import { replaceDomain } from "../../../common/common-style/js/replace-domain";
import { tabclicks } from "./search-result";
var cardscount =  21 ;
export function renderContent(data) {
    $('.result-container .result-count .result-number').text(data.length);
    var $container = document.querySelector(".result-container .parent-container .card-container");
    $container.innerHTML = "";
    // Loop through the data array
    for (let i = 0; i < data.length; i++) {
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

