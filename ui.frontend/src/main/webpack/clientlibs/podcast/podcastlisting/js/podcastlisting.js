$(".load-morebtn").click(function (e) {
    var hiddenCards = document.querySelectorAll('.card');
    var cardsshow = 3; var currentcard = 1;
    for (var i = 0; i < hiddenCards.length; i++) {

        if ((hiddenCards[i].style.display == 'none')) {
            if (currentcard <= cardsshow)
                hiddenCards[i].style.display = 'flex';
            currentcard++
        }

    }
    var total = 1;
    for (var j = 0; j < hiddenCards.length; j++) {
        //if (hiddenCards[j].hasAttribute('style')) {
            if ((hiddenCards[j].style.display != 'none')||hiddenCards[1].style.display ()) {
                total++
            }
        // } else {
        //     total++
        // }
        if (total == hiddenCards.length) {
            document.querySelector(".load-morebtn").style.display = "none"
        }
    }

})