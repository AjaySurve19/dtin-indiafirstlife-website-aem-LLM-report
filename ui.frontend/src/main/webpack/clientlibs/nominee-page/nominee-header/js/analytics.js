import { menuInteraction } from '../../../analytics/js/data-layer';

/* Nominee header links analytics start */

try{
    var nomineeHeaderLinks = document.querySelectorAll('.navigation .nav-container .nav-list a');
    nomineeHeaderLinks.forEach(function(element){
        element.addEventListener('click', function(e){
            var leveloneMenu = e.currentTarget.innerText.trim();
            var leveltwoMenu = '';
            var componentName = "header";
            var productId='';
            menuInteraction(leveloneMenu,leveltwoMenu,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

/* Nominee header links analytics end */
