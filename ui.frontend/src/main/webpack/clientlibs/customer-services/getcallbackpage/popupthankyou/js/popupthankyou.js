// after selecting time slot display thank you popup
const bookNowBtn = document.getElementById('book-now-btn');
const closeThankYouBtn = document.getElementById('close-thank-you');
const thankYouPopup = document.querySelector('.popup-thankyou .popup-thankyou-section');
const bookNowPopup = document.getElementById('askopenpopup'); // Added this line

bookNowBtn.addEventListener('click', function (event) {
    event.preventDefault(); // Prevent the default form submission behavior (page refresh)
    // Close the "Book Now" popup
    bookNowPopup.style.display = 'none';
    // Display the thank you popup
    thankYouPopup.style.display = 'block';
});

closeThankYouBtn.addEventListener('click', function () {
    // Close the thank you popup
    thankYouPopup.style.display = 'none';
});