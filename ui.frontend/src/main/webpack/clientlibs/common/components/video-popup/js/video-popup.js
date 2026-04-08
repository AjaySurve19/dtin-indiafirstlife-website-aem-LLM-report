document.addEventListener('DOMContentLoaded', function () {
    // Open the video popup
    function openPopup(link) {
        const videoPopupIframe = document.querySelector('#videoPopup iframe');
        videoPopupIframe.setAttribute('src', link);
        document.querySelector('#videoPopup').style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    // Close the video popup 
    function closePopup() {
        const videoPopupIframe = document.querySelector('#videoPopup iframe');
        videoPopupIframe.setAttribute('src', '');
        document.getElementById('videoPopup').style.display = 'none';
        document.body.style.overflow = 'visible';
    }

    // Close the video popup if the overlay is clicked
    window.addEventListener('click', function (event) {
        if (event.target === document.getElementById('videoPopup')) {
            closePopup();
        }
    });

    // Add onclick functionality for elements with the data-video-link attribute
    document.querySelectorAll('[data-video-link]').forEach(function (element) {
        element.onclick = function (e) {
            var link = e.currentTarget.getAttribute('data-video-link');
            openPopup(link);
        };
    });

    // Attach event listener to a parent element
    document.addEventListener('click', function (e) {
        // Check if the clicked element has the data-video-link attribute
        if (e.target && e.target.matches('[data-video-link]')) {
            var link = e.target.getAttribute('data-video-link');
            openPopup(link);
        }
    });

    // Add onclick functionality for the button in JavaScript to close the popup
    try {
        document.getElementById('close-popup').onclick = closePopup;
    } catch (error) {
        console.error(error);
    }
});
