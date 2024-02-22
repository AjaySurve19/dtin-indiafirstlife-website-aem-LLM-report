const toggleBtn = document.getElementById('toggle-btn');
const paragraphContainer = document.getElementById('paragraph-container');
const paragraphs = paragraphContainer.querySelectorAll('.featured-stories-card-show');
const mobileParagraphsToShow = 4;
let currentParagraphsToShow = window.innerWidth >= 768 ? 8 : mobileParagraphsToShow;

function toggleParagraphs() {
    paragraphs.forEach((paragraph, index) => {
        if (index < currentParagraphsToShow) {
            paragraph.classList.add('active');
        } else {
            paragraph.classList.remove('active');
        }
    });
}

function handleToggle() {
    if (toggleBtn.textContent === 'View All') {
        currentParagraphsToShow += mobileParagraphsToShow;
        if (currentParagraphsToShow >= paragraphs.length) {
            toggleBtn.innerHTML = '<button class="treasure-featured-viewall" id="toggle-btn"><p>Show Less<p><img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="view-all"></button>';
        }
    } else {
        currentParagraphsToShow = window.innerWidth >= 768 ? 8 : mobileParagraphsToShow;
        toggleBtn.innerHTML = '<button class="treasure-featured-viewall" id="toggle-btn"><p>View All<p><img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="view-all"></button>';
    }
    toggleParagraphs();
}

toggleBtn.addEventListener('click', handleToggle);

window.addEventListener('resize', function () {
    currentParagraphsToShow = window.innerWidth >= 768 ? 8 : mobileParagraphsToShow;
    toggleParagraphs();
    if (currentParagraphsToShow >= paragraphs.length) {
        toggleBtn.innerHTML = '<button class="treasure-featured-viewall" id="toggle-btn"><p>Show Less<p><img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="view-all"></button>';
    } else {
        toggleBtn.innerHTML = '<button class="treasure-featured-viewall" id="toggle-btn"><p>View All<p><img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="view-all"></button>';
    }
});

toggleParagraphs();