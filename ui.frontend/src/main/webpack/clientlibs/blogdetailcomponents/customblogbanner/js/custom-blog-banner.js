// Call the function on document load
document.addEventListener('DOMContentLoaded', function () {
    updateButtonContent();
});

function updateButtonContent() {
    var shareButton = document.querySelector('.share-link__button');
    var btnText = $(shareButton).data("btntext") != "" || null || undefined ? $(shareButton).data("btntext") :"Share";
    if (window.innerWidth <= 767) {
        shareButton.innerHTML = ''; // Remove inner HTML content
       
    } else {
        shareButton.innerHTML = btnText; // Restore original content
       
    }
}
