import { menuInteraction } from '../../../analytics/js/data-layer';

//Footer CTA Analytics Start

try{
    var footerCTA = document.querySelectorAll('.footer-cust-main a');
    footerCTA.forEach(function(element){
        element.addEventListener('click', function(e){
            if(e.currentTarget.parentElement.classList.contains("fhd")){
                var leveloneMenu = e.currentTarget.textContent.trim();
                var leveltwoMenu = '';
            }
            else{
                var leveloneMenu = e.currentTarget.closest('.col-sm-3').querySelector(".fhd").textContent.trim();
                var leveltwoMenu = e.currentTarget.textContent.trim();
            }
            var componentName = "footer";
            var productId='';
            menuInteraction(leveloneMenu,leveltwoMenu,componentName,productId);
        });
    });
} catch(error){
    console.error('Element not found', error);
}

//Footer CTA Analytics End