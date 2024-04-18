// Function to handle tab click events
function handleTabClick(event) {
    // Get all tabs and images
    const tabs = document.querySelectorAll('.health-probs-with-being-main .cmp-tabs__tab');
    const images = document.querySelectorAll('.health-probs-with-being-main .cmp-image');

    // Deactivate all tabs and hide all images
    tabs.forEach(tab => {
        tab.classList.remove('cmp-tabs__tab--active');
        tab.setAttribute('aria-selected', 'false');
    });

    images.forEach(img => {
        img.style.display = 'none';
    });

    // Activate the clicked tab and set aria-selected attribute
    event.target.classList.add('cmp-tabs__tab--active');
    event.target.setAttribute('aria-selected', 'true');

    // Determine which tab was clicked and show corresponding image
    const index = Array.from(tabs).indexOf(event.target);
    if (index >= 0 && index < images.length) {
        // Show the image corresponding to the clicked tab index
        images[index].style.display = 'block';
    }
}

// Add event listeners to each tab
document.querySelectorAll('.health-probs-with-being-main .cmp-tabs__tab').forEach(tab => {
    tab.addEventListener('click', handleTabClick);
});

// Initialization function to set the default active tab and image
function initializeTabs() {
    // Get all tabs and images
    const tabs = document.querySelectorAll('.health-probs-with-being-main .cmp-tabs__tab');
    const images = document.querySelectorAll('.health-probs-with-being-main .cmp-image');

    // Deactivate all tabs except the first one
    for (let i = 1; i < tabs.length; i++) {
        tabs[i].classList.remove('cmp-tabs__tab--active');
        tabs[i].setAttribute('aria-selected', 'false');
    }

    // Hide all images except the first one
    for (let i = 1; i < images.length; i++) {
        images[i].style.display = 'none';
    }

    // Activate the first tab and set aria-selected attribute
    tabs[0].classList.add('cmp-tabs__tab--active');
    tabs[0].setAttribute('aria-selected', 'true');

    // Hide all images
    images.forEach(img => {
        img.style.display = 'none';
    });

    // Display the image corresponding to the first tab by default
    if (images.length > 0) {
        images[0].style.display = 'block';
    }
}

// Call the initialization function on page load
window.addEventListener('DOMContentLoaded', initializeTabs);
