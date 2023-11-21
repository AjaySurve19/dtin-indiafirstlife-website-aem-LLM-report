$('.share-link__wrapper .share-link__button').click(function(btn){
    $(btn.currentTarget.nextElementSibling).toggleClass('d-none-popup');
});