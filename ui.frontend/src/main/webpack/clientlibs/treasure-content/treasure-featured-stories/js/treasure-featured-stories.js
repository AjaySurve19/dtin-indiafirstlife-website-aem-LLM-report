const toggleBtn = document.getElementById('toggle-btn');
const paragraphContainer = document.getElementById('paragraph-container');

const mobileParagraphsToShow = 4;
let currentParagraphsToShow = window.innerWidth >= 768 ? 8 : mobileParagraphsToShow;

export function toggleParagraphs() {
    const paragraphs = paragraphContainer.querySelectorAll('.featured-stories-card-show');
    paragraphs.forEach((paragraph, index) => {
        if (index < currentParagraphsToShow) {
            paragraph.classList.add('active');
        } else {
            paragraph.classList.remove('active');
        }
    });
}

export function handleToggle() {
    const paragraphs = paragraphContainer.querySelectorAll('.featured-stories-card-show');
    if (toggleBtn.textContent.trim() === 'View All') {
        currentParagraphsToShow += mobileParagraphsToShow;
        if (currentParagraphsToShow >= paragraphs.length) {
            toggleBtn.innerHTML = '<button class="treasure-featured-viewall" id="toggle-btn"><p>View Less</p><img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" style="transform: rotate(180deg);" alt="view-all"></button>';
        }
            
    toggleParagraphs();
    } else {
        currentParagraphsToShow = window.innerWidth >= 768 ? 8 : mobileParagraphsToShow;
        toggleBtn.innerHTML = '<button class="treasure-featured-viewall" id="toggle-btn"><p>View All</p><img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="view-all"></button>';
        toggleParagraphs();
        $('html, body').animate({
            'scrollTop': ($(".treasure-featured-viewall").offset().top - 500)
        }, 700);
    }
}

toggleBtn.addEventListener('click', handleToggle);

window.addEventListener('resize', function () {
    const paragraphs = paragraphContainer.querySelectorAll('.featured-stories-card-show');
    currentParagraphsToShow = window.innerWidth >= 768 ? 8 : mobileParagraphsToShow;
    toggleParagraphs();
    if (currentParagraphsToShow >= paragraphs.length) {
        toggleBtn.innerHTML = '<button class="treasure-featured-viewall" id="toggle-btn"><p>View Less</p><img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" style="transform: rotate(180deg);" alt="view-all"></button>';
    } else {
        toggleBtn.innerHTML = '<button class="treasure-featured-viewall" id="toggle-btn"><p>View All</p><img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="view-all"></button>';
    }
});

toggleParagraphs();
document.addEventListener('DOMContentLoaded', function () { 
    if (window.innerWidth >= 768) {
        if (document.querySelectorAll(".treasure-featured-card .featured-stories-cards .featured-stories-card-show").length <= 8) {
            document.querySelector(".treasure-featured-card .featured-stories-container .treasure-featured-viewall").style.display = 'none'
        }
    } else { 
        if (document.querySelectorAll(".treasure-featured-card .featured-stories-cards .featured-stories-card-show").length <= 4) {
            document.querySelector(".treasure-featured-card .featured-stories-container .treasure-featured-viewall").style.display = 'none'
        }
    }
    //featuredreadpara();
});
// read more and read less functionality for featured stories card 
export function featuredreadpara() { 
    if (window.matchMedia("(max-width: 767px)").matches) { 
        var maxLength = 10; // Maximum number of words to display initially
        var showText = " Read more";
        var hideText = " Read less";
    
        $(".feature-description").each(function () {
            var $content = $(this).find(".featured-para").first();
            var content = $content.text().replaceAll("\n", "").replace("Read more", "").replace("Read less", "").split(' ');

            // If content exceeds maxLength, truncate and add Read More link
            if (content.length > maxLength) {
                var truncatedText = content.slice(0, maxLength).join(' ');
                $content.data('fullText', content.join(' ')); // Store full text
                $content.text(truncatedText);
                $content.append('<div class="featured-stories-readmore"></div>');
                $content.find(".featured-stories-readmore").text(showText);
            } else { 
                $content.find(".featured-stories-readmore").hide();
            }
        });
       
            // Show full text or truncated text when "Read more" is clicked
        // Iterate over each feature-description
    
        $(".featured-stories-readmore").click(function (e) {
            tooglereadpara(e);
        });
    }
}
function tooglereadpara(e) { 
    var maxLength = 10; // Maximum number of words to display initially
    var showText = " Read more";
    var hideText = " Read less";
    e.preventDefault(); // Prevent the default link behavior
    e.stopPropagation(); // Prevent event propagation
    var $content = $(e.currentTarget).parent(".featured-para").first();
    var content =$content.text().replaceAll("\n"," ").replace("Read more","").replace(" Read less","");
    var fullText = $content.data('fullText').replaceAll("\n", " ").trim();

    if (content.trim() === fullText.trim()) {
        // If showing full text, truncate
        var truncatedText = fullText.split(' ').slice(0, maxLength).join(' ');
        $content.text(truncatedText);
        $content.append('<div class="featured-stories-readmore"> </div>');
        $content.find(".featured-stories-readmore").text(showText);
        $content.find(".featured-stories-readmore").click(function (e) {
            tooglereadpara(e);
        });

    } else {
        // If showing truncated text, show full text
        $content.text(fullText);
        $content.append('<div class="featured-stories-readmore"> </div>');
        $content.find(".featured-stories-readmore").text(hideText);
        $content.find(".featured-stories-readmore").click(function (e) {
            tooglereadpara(e);
        });

    }
}