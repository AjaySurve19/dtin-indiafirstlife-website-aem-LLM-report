document.addEventListener('DOMContentLoaded', function () {
    starRating();
    customerReviewsSlider();
})

function customerReviewsSlider() {

    if ($('.customerReviews-wrapper .card').length >= 3) {
        $('.customerReviews-wrapper').slick({
            slidesToShow: 2.7,        // Number of slides to show at once
            slidesToScroll: 1,      // Number of slides to scroll at once
            dots: false,             // Enable dots (bullet points)
            infinite: false,         // Enable infinite scrolling
            arrows: true,
            responsive: [
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 1.3,   // Adjust number of slides to show on smaller screens
                    }
                }
            ]
        });
    }

}

function starRating() {
    const ratingContainers = document.querySelectorAll('.card__rating');

    ratingContainers.forEach(container => {
        const rating = parseInt(container.getAttribute('data-rating'), 10);
        const maxStars = 5;

        container.innerHTML = ''; // Clear any existing content

        for (let i = 1; i <= maxStars; i++) {
            const star = document.createElement('span');
            if (i <= rating) {
                star.classList.add('star');
                star.textContent = '★';
            } else {
                star.classList.add('star-empty');
                star.textContent = '☆';
            }
            container.appendChild(star);
        }
    });
}


//JavaScript to handle star click and rating.
document.addEventListener('DOMContentLoaded', () => {
    const starRatingContainer = document.querySelector('.star-rating');
    const stars = starRatingContainer.querySelectorAll('.star');

    stars.forEach((star, index) => {
        star.addEventListener('click', () => {
            const rating = index + 1; // Calculate rating (1-5)

            // Set the data-rating attribute on the parent container
            starRatingContainer.setAttribute('data-rating', rating);

            // Update the appearance of the stars
            updateStarRating(starRatingContainer, rating);
        });
    });

    /**
     * Updates the visual appearance of the stars based on the given rating.
     * @param {HTMLElement} container - The parent element containing the stars.
     * @param {number} rating - The rating (number of filled stars).
     */
    function updateStarRating(container, rating) {
        const stars = container.querySelectorAll('.star');
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.add('selected'); // Or 'rated', 'active', etc.
                star.setAttribute('fill', '#ffc107'); // Make it yellow
            } else {
                star.classList.remove('selected');
                star.setAttribute('fill', 'none'); // Make it empty
            }
        });
    }
});

$('.feedback-section >.cmp-container .button .cmp-button').on('click', function (e) {
    e.preventDefault();
    $('body').css('overflow', 'hidden');
    $('.overlay').css('display', 'flex');
})

$('.desk-close-btn.close-button').on('click', function (e) {
    e.preventDefault();
    $('body').css('overflow', 'none');
    $('.overlay').css('display', 'none');
})