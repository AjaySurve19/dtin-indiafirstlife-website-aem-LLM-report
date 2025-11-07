function awardsslick() {
    if ($(".awards_card_container.award_card-slider .cmp-container .cmp-teaser").length > 3) {
        $(".awards_card_container.award_card-slider .cmp-container").slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            infinite: false,
            dots: false,
            arrows: true,
            responsive: [
                {
                    breakpoint: 767,
                    settings: {
                        slidesToShow: 1.25,
                        dots: true
                    }
                }
            ]
        });
    } else { 
        document.querySelectorAll(".awards_card_container.award_card-slider .cmp-container .cmp-teaser").forEach(item => { 
            item.style.maxWidth='411px'
        })
    }
}

document.addEventListener("DOMContentLoaded", function () {
    // awardsslick() 
})
var awardsresponse=null
function awardscard(year) {
    var requestBody = {
        query: `
            {
                awards_RecognitionIndiafirstLifeInsuranceList{
                  items{
                    _path,
                  awardsName,
                  awardsDescription{
                  html
                },
                  awardImage{
                  ...on ImageRef{
                    _path
                  }
                }
                  }
                }
            }
      `,
        variables: {}
    }

    callgraphqlAPI(requestBody).then(function (response) {
        awardsresponse=response
        renderAwards(year)
    }).catch(function (e) {
        console.log(e)
    })
}

function renderAwards(year) {
    if (awardsresponse != null) {
        const selectedyear = year;
        const inputData = awardsresponse;
        const organizedByYear = {};

        inputData.data.awards_RecognitionIndiafirstLifeInsuranceList.items.forEach(item => {
            const yearMatch = item._path.match(/\/(\d{4})\//);

            if (yearMatch) {
                const year = yearMatch[1];
                if (!organizedByYear[year]) {
                    organizedByYear[year] = [];
                }
                organizedByYear[year].push(item);
            }
        });

        const finalObject = {
            "data": {
                "awards_RecognitionIndiafirstLifeInsuranceList": {
                    "itemsByYear": organizedByYear
                }
            }
        };
        $(".awards-desc-cards .awards_card_container.award_card-slider .cmp-container")[0].innerHTML = '';
        $(".awards_card_container.award_card-slider .cmp-container").slick('unslick')
        let htmlstructure = "";
        for (const year in finalObject.data.awards_RecognitionIndiafirstLifeInsuranceList.itemsByYear) {
            if(year===selectedyear){
                if (finalObject.data.awards_RecognitionIndiafirstLifeInsuranceList.itemsByYear.hasOwnProperty(year)) {
                    const itemsForYear = finalObject.data.awards_RecognitionIndiafirstLifeInsuranceList.itemsByYear[selectedyear];
                    itemsForYear.forEach(item => {
                        let awardImage="";
                        if(item.hasOwnProperty("awardImage")){
                            awardImage=item.awardImage._path
                        }
                        htmlstructure += '<div class="teaser">'
                        htmlstructure += '<div id="teaser-with-picture-tag-68c992cc68" class="cmp-teaser">'
                        htmlstructure += '<div class="cmp-teaser__content">'
                        htmlstructure += '<h2 class="cmp-teaser__title">' + item.awardsName + '</h2>'
                        htmlstructure += '<div class="cmp-teaser__description">' + item.awardsDescription.html + '</div>'
                        // htmlstructure += '<div class="cmp-teaser__action-container">'
                        // htmlstructure += '<a class="cmp-teaser__action-link" id="teaser-with-picture-tag-68c992cc68-cta-33a4398ca5"  tabindex="0">Read more</a>'
                        // htmlstructure += '</div>'
                        htmlstructure += '</div>'
                        htmlstructure += '<picture class="cmp-teaser__picture">'
                        htmlstructure += '<source media="(min-width: 1024px)" srcset="' +awardImage+ '">'
                        htmlstructure += ' <source media="(min-width: 768px) and (max-width: 1023px)">'
                        htmlstructure += '<source media="(max-width: 767px)" srcset="' +awardImage+'">'
                        htmlstructure += '<img src="' +awardImage+ '" alt="Guaranteed Pension Plan">'
                        htmlstructure += '</picture> '
                        htmlstructure += '</div>'
                        htmlstructure += '</div>'
                    });
                }
            }
        }
        $(".awards-desc-cards .awards_card_container.award_card-slider .cmp-container")[0].innerHTML = htmlstructure;
        awardsslick();
    } else {
        awardscard(year);
    }
}

const listItems = document.querySelectorAll(".awards-desc-cards  .year-dropdown .dropdown-content li");

  // Iterate over each list item and simulate a click
  listItems.forEach(item => {
      item.addEventListener('click', (e) => {
        let year = e.currentTarget.getAttribute("data-value");
        document.querySelector(".awards-desc-cards .cmp-title__text").innerHTML = year;

        renderAwards(year)
    });

});