function awardsslick() {
    if ($(".awards_card_container.award_card-slider .cmp-container .cmp-teaser").length > 3 && !$('.awards-rewamp').length) {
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
    awardsslick() 
})
var awardsresponse=null
function awardscard(year) {
    // Get current language from HTML lang attribute
    const currentLang = document.getElementsByTagName('html')[0].getAttribute('lang') || 'en';
    var requestBody = {
        query: `
            {
                awards_RecognitionIndiafirstLifeInsuranceList(
                    _locale: "${currentLang}"
                ){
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
        console.error(e)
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
        const $slider = $(".awards-desc-cards .awards_card_container.award_card-slider .cmp-container");
        // Check if slick is initialized on this specific element, not globally
        if ($slider.hasClass("slick-initialized")) {
            $slider.slick("unslick");
        }
        // Now safely clear HTML after unslicking
        $slider.html('');

        let htmlstructure = "";
        for (const year in finalObject.data.awards_RecognitionIndiafirstLifeInsuranceList.itemsByYear) {
            if(year===selectedyear){
                if (finalObject.data.awards_RecognitionIndiafirstLifeInsuranceList.itemsByYear.hasOwnProperty(year)) {
                    const itemsForYear = finalObject.data.awards_RecognitionIndiafirstLifeInsuranceList.itemsByYear[selectedyear];
                    itemsForYear.forEach(item => {
                        let awardImage="";
                        if(item.hasOwnProperty("awardImage")){
                            awardImage=item?.awardImage?._path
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
                        
                        // Only add active year span if awards-rewamp exists
                        if ($('.awards-rewamp').length) {
                            htmlstructure += '<span class="active-year"></span>'
                            htmlstructure += '<img src="' +awardImage+ '" alt="Guaranteed Pension Plan">'
                        }
                        htmlstructure += '</picture> '
                        htmlstructure += '</div>'
                        htmlstructure += '</div>'
                    });
                }
            }
        }
        $(".awards-desc-cards .awards_card_container.award_card-slider .cmp-container")[0].innerHTML = htmlstructure;
        awardsslick();
        
        // Only call these functions if awards-rewamp exists
        if ($('.awards-rewamp').length) {
            // Add active year to each card
            addActiveYearToCards();
            
            // Call loadMoreLess after HTML is rendered
            setTimeout(() => {
                loadMoreLess();
            }, 100);
        }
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

        renderAwards(year);
        // loadMoreLess is now called inside renderAwards after data is loaded
    });

});


//add active year to every cards
function addActiveYearToCards() {
    const yearText = document.querySelector(".awards-rewamp .awards-title.awards_card-title")?.textContent || 
                     document.querySelector(".awards-desc-cards .cmp-title__text")?.textContent;
    
    if (yearText) {
        const activeYearElements = document.querySelectorAll(".awards-rewamp .cmp-teaser__picture .active-year");
        activeYearElements.forEach(element => {
            element.innerText = yearText.trim();
        });
    }
}

// Call on page load
document.addEventListener("DOMContentLoaded", function () {
    if ($('.awards-rewamp').length) {
        addActiveYearToCards();
    }
});


//Initially code for the load more/less button
const loadMoreLessBtn = document.querySelector(".awards-rewamp .load-more-btn");
let currentlyVisibleCards = 0;

function loadMoreLess(){
    // Only run if awards-rewamp exists
    if (!$('.awards-rewamp').length) {
        return;
    }
    
    // Query elements dynamically each time the function is called
    const awardsCardList = document.querySelectorAll(".awards-rewamp .teaser");
    
    // Determine initial cards to show based on screen size
    const isMobile = window.innerWidth <= 767;
    const initialCardsToShow = isMobile ? 4 : 6;
    
    loadMoreLessBtn?.classList.add("hideLoadMoreBtn");

    if(awardsCardList.length > initialCardsToShow){
        loadMoreLessBtn?.classList.remove("hideLoadMoreBtn");
        
        // Show only initial cards
        for(let i = 0; i < awardsCardList.length; i++){
            if(i < initialCardsToShow){
                awardsCardList[i].style.display = "block";
            } else {
                awardsCardList[i].style.display = "none";
            }
        }
        currentlyVisibleCards = initialCardsToShow;
        
        // Reset button text to "Load More"
        const textElement = loadMoreLessBtn?.querySelector(".cmp-button__text");
        if (textElement) {
            textElement.textContent = "Load More";
        }
        loadMoreLessBtn?.classList.remove("rotate");
    } else {
        // If cards are less than or equal to initial count, show all and hide button
        for(let i = 0; i < awardsCardList.length; i++){
            awardsCardList[i].style.display = "block";
        }
        currentlyVisibleCards = awardsCardList.length;
    }
}

// Only call on load if awards-rewamp exists
if ($('.awards-rewamp').length) {
    loadMoreLess();
}

// Re-initialize on window resize to handle desktop/mobile switch
window.addEventListener('resize', function() {
    if ($('.awards-rewamp').length) {
        loadMoreLess();
    }
});

//on click of the load more and load less btn fucntionality
document.querySelector(".awards-rewamp .button.load-more-btn")?.addEventListener("click", (e) => {
    // The container div that wraps the button
    const container = e.currentTarget;
    
    // Always find the span text element *inside this container only*
    const textElement = container.querySelector(".cmp-button__text");
    if (!textElement) {
        return; // safety check
    }

    // Get all teaser cards dynamically
    const awardsCardList = document.querySelectorAll(".awards-rewamp .teaser");
    const currentText = textElement.textContent.trim();
    
    // Determine cards per load based on screen size
    const isMobile = window.innerWidth <= 767;
    const cardsPerLoad = isMobile ? 4 : 6;
    const totalCards = awardsCardList.length;

    if (currentText === "Load More") {
        // Calculate how many more cards to show
        const cardsToShow = Math.min(currentlyVisibleCards + cardsPerLoad, totalCards);
        
        // Show cards up to the new visible count
        for (let i = currentlyVisibleCards; i < cardsToShow; i++) {
            awardsCardList[i].style.display = "block";
        }
        
        currentlyVisibleCards = cardsToShow;
        
        // If all cards are now visible, change to "Load Less"
        if (currentlyVisibleCards >= totalCards) {
            textElement.textContent = "Load Less";
            container.classList.add("rotate");
        }
        // Otherwise keep "Load More"
        
    } else {
        // Load Less: hide all cards except initial count
        const initialCardsToShow = cardsPerLoad;
        
        for (let i = initialCardsToShow; i < awardsCardList.length; i++) {
            awardsCardList[i].style.display = "none";
        }
        
        currentlyVisibleCards = initialCardsToShow;
        
        // Change text back to "Load More"
        textElement.textContent = "Load More";
        container.classList.remove("rotate");
        
        // Scroll to awards section smoothly
        const awardsSection = document.querySelector(".awards-rewamp");
        if (awardsSection) {
            awardsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
});
