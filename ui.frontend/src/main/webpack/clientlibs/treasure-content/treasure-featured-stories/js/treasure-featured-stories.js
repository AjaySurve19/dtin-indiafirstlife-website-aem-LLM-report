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
    if (toggleBtn.textContent === 'Show More') {
        currentParagraphsToShow += mobileParagraphsToShow;
        if (currentParagraphsToShow >= paragraphs.length) {
            toggleBtn.innerHTML = 'Show Less<img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="view-all">';
        }
    } else {
        currentParagraphsToShow = window.innerWidth >= 768 ? 8 : mobileParagraphsToShow;
        toggleBtn.innerHTML = 'Show More<img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="view-all">';
    }
    toggleParagraphs();
}

toggleBtn.addEventListener('click', handleToggle);

window.addEventListener('resize', function () {
    currentParagraphsToShow = window.innerWidth >= 768 ? 8 : mobileParagraphsToShow;
    toggleParagraphs();
    if (currentParagraphsToShow >= paragraphs.length) {
        toggleBtn.innerHTML = 'Show Less<img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="view-all">';
    } else {
        toggleBtn.innerHTML = 'Show More<img src="/content/dam/ifliwebsite/icons/Arrow-dwon-Button.svg" alt="view-all">';
    }
});

toggleParagraphs();