// Call the function on document load
document.addEventListener('DOMContentLoaded', function () {
    updateButtonContent();
});

function updateButtonContent() {
    var shareButton = document.querySelector('.share-link__button');
    if (window.innerWidth <= 767) {
        shareButton.innerHTML = ''; // Remove inner HTML content
       
    } else {
        shareButton.innerHTML = 'Share'; // Restore original content
       
    }
}
