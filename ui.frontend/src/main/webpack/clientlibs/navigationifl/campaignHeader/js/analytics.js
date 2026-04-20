import { headerctaClick } from '../../../analytics/js/data-layer';
// Brand Launch Header analytics START

try{
    var brandLaunchHeaderCta = document.querySelectorAll('.campaign-header-wrapper .header-inner-container .brand-dropdown-wrap .brand-dropdown .brand-dropdown-content a');
    if(brandLaunchHeaderCta){
        brandLaunchHeaderCta.forEach(function (btn) {    
            btn.addEventListener('click', function(e){
                var ctaText = e.currentTarget?.innerText.trim();
                var componentName = 'header';
                var productId='';
                headerctaClick(ctaText,componentName,productId);
            });
        });
    }
} catch(error){
    console.error('Element not found', error);
}

// Brand Launch Header analytics END