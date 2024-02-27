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
            toggleBtn.innerHTML = '<button class="treasure-featured-viewall" id="toggle-btn"><p>View Less<p><img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" style="transform: rotate(180deg);" alt="view-all"></button>';
        }
            
    toggleParagraphs();
    } else {
        currentParagraphsToShow = window.innerWidth >= 768 ? 8 : mobileParagraphsToShow;
        toggleBtn.innerHTML = '<button class="treasure-featured-viewall" id="toggle-btn"><p>View All<p><img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="view-all"></button>';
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
        toggleBtn.innerHTML = '<button class="treasure-featured-viewall" id="toggle-btn"><p>View Less<p><img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" style="transform: rotate(180deg);" alt="view-all"></button>';
    } else {
        toggleBtn.innerHTML = '<button class="treasure-featured-viewall" id="toggle-btn"><p>View All<p><img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="view-all"></button>';
    }
});

toggleParagraphs();