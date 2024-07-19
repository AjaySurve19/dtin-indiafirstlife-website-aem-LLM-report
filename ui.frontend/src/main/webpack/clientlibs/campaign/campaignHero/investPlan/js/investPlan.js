document.addEventListener('DOMContentLoaded', function() {


    let cardItems = document.querySelectorAll(".banner-cards .cmp-container .teaser.banner-cards__item");

    cardItems.forEach(function(cardEle) {
        cardEle.addEventListener('click', function(e) {
            event.preventDefault();
        })
    })
})