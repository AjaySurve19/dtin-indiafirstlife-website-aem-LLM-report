
document.querySelector(".search-bar .index-search-input")?.addEventListener('input', function (event) {
    keyPressSearch(event)
})

function keyPressSearch(event) {
    if (document.querySelector(".search-bar .index-search-input").value != '') {
        let searchterm = event.currentTarget.value.toLowerCase();
        let listitems = document.querySelectorAll(".negative-though-variation .index-cards li a");
        for (const element of listitems) {
            if (!element.innerText.toLowerCase().includes(searchterm)) {
                element.parentElement.style.display = 'none';
            } else {
                if (element.parentElement.style.display == 'none') {
                    element.parentElement.removeAttribute('style');
                }
            }
        }
        let indexCards = document.querySelectorAll('.index-cards');

        // Loop through each index-cards element
        indexCards.forEach(function (card) {
            // Get all the li elements with style display: none; within the cards-description
            let hiddenLi = card.querySelectorAll('.cards-description li[style="display: none;"]');

            // If all the li elements within the cards-description are hidden, hide the index-cards element
            if (hiddenLi.length === card.querySelectorAll('.cards-description li').length) {
                card.style.display = 'none';
            } else {
                card.removeAttribute('style');
            }
            if (document.querySelectorAll('.negative-though-variation .index-cards[style="display: none;"]').length == document.querySelectorAll('.negative-though-variation .index-cards').length) {
                document.querySelector(".index-page-section .error-message-search").style.display = 'block';
            } else {
                document.querySelector(".index-page-section .error-message-search").style.display = 'none';
            }
        });
    } else {
        //display all cards 
        let listitems = document.querySelectorAll(".negative-though-variation .index-cards li a");
        for (const element of listitems) {
            element.parentElement.removeAttribute("style")
        }
        let indexCardss = document.querySelectorAll('.index-cards');

        indexCardss.forEach(function (card) {

            card.removeAttribute("style")

        });
    }
}