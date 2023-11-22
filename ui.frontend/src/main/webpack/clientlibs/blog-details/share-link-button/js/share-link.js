$('.share-link__wrapper .share-link__button').click(function (btn) {
    btn.stopPropagation();
    $(btn.currentTarget.nextElementSibling).toggleClass('d-none-popup');
});


window.addEventListener('click', (function() {
  if(document.querySelector(".share-link__popup").classList.contains("d-none-popup")==""){
      $('.share-link__popup').toggleClass('d-none-popup');
 }
}))