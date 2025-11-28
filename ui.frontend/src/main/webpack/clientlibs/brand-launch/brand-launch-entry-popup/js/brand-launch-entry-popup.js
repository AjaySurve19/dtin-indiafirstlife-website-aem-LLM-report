document.addEventListener('DOMContentLoaded', () => {
    if(sessionStorage.getItem('IFLWebsite:BrandPopupClosed')){
        if(sessionStorage.getItem('IFLWebsite:BrandPopupClosed') == 'false'){
            $('.bl-entry-popup').css('display','block');
        }
    }
    else{
        $('.bl-entry-popup').css('display','block');
    }
    const el = document.querySelector('.bl-entry-popup .cmp-teaser');

    if (!el) return; // safety check

    el.addEventListener('click', (e) => {
        const after = getComputedStyle(el, '::after');
        const rect = el.getBoundingClientRect();

        const w = parseFloat(after.width);
        const h = parseFloat(after.height);
        const top = rect.top + parseFloat(after.top);
        const left = rect.left + parseFloat(after.left);

        if (
            e.clientX >= left &&
            e.clientX <= left + w &&
            e.clientY >= top &&
            e.clientY <= top + h
        ) {
            sessionStorage.setItem('IFLWebsite:BrandPopupClosed','true');
            $('.bl-entry-popup').css('display','none');
        }
    });
});
